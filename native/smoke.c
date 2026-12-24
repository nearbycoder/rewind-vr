/* Headless host for the actual game. Blood generates rewind.h. replay.mjs generates
 * replay.h from the web catalog, the ABI and a fresh run of the WebAssembly game. */
#include <inttypes.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "rewind.h"
#include "replay.h"

#define LEN(a) (sizeof(a) / sizeof((a)[0]))
#define CHECK(expr) check((expr), #expr, __LINE__)
#define CALL(expr) do { expr; check(1, #expr, __LINE__); } while (0)
_Static_assert(sizeof(float) == sizeof(uint32_t), "Blood XR needs 32-bit floats");
_Static_assert(LEN(inputs) == LEN(frame_hashes), "missing frame checks");

static void check(int ok, const char *expression, int line) {
  if (blood_cdylib_last_trap()) {
    fprintf(stderr, "Blood trap at line %d in %s: %s\n", line, expression, blood_last_trap_msg());
    exit(EXIT_FAILURE);
  }
  if (!ok) {
    fprintf(stderr, "Smoke check failed at line %d: %s\n", line, expression);
    exit(EXIT_FAILURE);
  }
}

/* Hash floats as words without violating C's aliasing rules. */
static uint32_t mix(uint32_t hash, const void *buffer, size_t words) {
  const unsigned char *bytes = buffer;
  for (size_t i = 0; i < words; i++) {
    uint32_t word;
    memcpy(&word, bytes + 4 * i, 4);
    hash = (hash ^ word) * 16777619u;
  }
  return hash;
}

static void rental(uint64_t h) {
  int32_t data[LEN(paid)], next[LEN(paid)];
  CHECK(store_start(h, campaign, LEN(campaign), titles, LEN(titles)) == 1);
  uint32_t revision;
  CALL(revision = store_revision(h));
  CALL(store_step(h, .5f));
  for (size_t i = 0; i < LEN(commands); i++) {
    CHECK(store_command(h, commands[i][0], commands[i][1], 0) == commands[i][2]);
  }
  CHECK(store_revision(h) != revision);
  CHECK(store_read(h, data, LEN(data)) == (int32_t)LEN(data));
  CHECK(memcmp(data, paid, sizeof(data)) == 0);
  CHECK(store_command(h, NEXT, 0, 0) == ARRIVED);
  CHECK(store_read(h, next, LEN(next)) == (int32_t)LEN(next));
  CHECK(memcmp(data, next, sizeof(data)) != 0);
  data[0]++; /* Unsupported save version. The live shift must survive unchanged. */
  CHECK(store_restore(h, data, LEN(data)) == 0);
  CHECK(store_read(h, data, LEN(data)) == (int32_t)LEN(data));
  CHECK(memcmp(data, next, sizeof(data)) == 0);
  CHECK(store_restore(h, paid, LEN(paid)) == 1);
  CHECK(store_read(h, data, LEN(data)) == (int32_t)LEN(data));
  CHECK(memcmp(data, paid, sizeof(data)) == 0);
}

static uint32_t frames(uint64_t h, uint32_t *out) {
  float input[IN_WORDS], env[ENV_WORDS] = {0};
  float controls[LEN(initial_controls)], signal[LEN(initial_controls)] = {0};
  memcpy(controls, initial_controls, sizeof(controls));
  uint32_t hash = 2166136261u;
  for (size_t n = 0; n < LEN(inputs); n++) {
    memcpy(input, inputs[n], sizeof(input));
    CALL(store_controls(h, controls, LEN(controls)));
    controls[3] = 0;
    CALL(bxr_frame(h, input, IN_WORDS, out, OUT_WORDS, instances, LEN(instances),
                   draws, LEN(draws), events, LEN(events), env, ENV_WORDS));
    CALL(store_signal(h, signal, LEN(signal)));
    CHECK(out[OUT_INSTANCES] <= LEN(instances) / INSTANCE_STRIDE);
    CHECK(out[OUT_DRAWS] <= LEN(draws) / DRAW_STRIDE);
    CHECK(out[OUT_EVENTS] <= LEN(events) / EVENT_STRIDE);
    hash = mix(hash, out, OUT_WORDS);
    hash = mix(hash, instances, out[OUT_INSTANCES] * INSTANCE_STRIDE);
    hash = mix(hash, draws, out[OUT_DRAWS] * DRAW_STRIDE);
    hash = mix(hash, events, out[OUT_EVENTS] * EVENT_STRIDE);
    hash = mix(hash, env, ENV_WORDS);
    hash = mix(hash, input + IN_HEAD, 7);
    hash = mix(hash, input + IN_VIEWS, 2 * VIEW_STRIDE);
    hash = mix(hash, signal, LEN(signal));
    if (hash != frame_hashes[n]) {
      fprintf(stderr, "Frame %zu differs: native %08" PRIx32 ", WebAssembly %08" PRIx32 "\n",
              n, hash, frame_hashes[n]);
      exit(EXIT_FAILURE);
    }
  }
  return hash;
}

static uint32_t scene(uint64_t h, const uint32_t *out) {
  float materials[MAX_MATERIALS * MATERIAL_STRIDE] = {0};
  uint32_t hash = 2166136261u;
  for (uint32_t id = 0; id < out[OUT_MESH_COUNT]; id++) {
    uint32_t info[MESH_INFO_WORDS] = {0};
    bxr_mesh_info(h, id, info, LEN(info));
    CHECK(info[0] <= LEN(vertices) / VERTEX_STRIDE && info[1] <= LEN(indices));
    if (!info[1]) continue;
    size_t words = info[0] * VERTEX_STRIDE;
    CALL(bxr_copy_mesh(h, id, vertices, words, indices, info[1]));
    hash = mix(mix(hash, vertices, words), indices, info[1]);
  }
  CHECK(out[OUT_MATERIAL_COUNT] <= MAX_MATERIALS);
  CALL(bxr_copy_materials(h, materials, LEN(materials)));
  return mix(hash, materials, out[OUT_MATERIAL_COUNT] * MATERIAL_STRIDE);
}

int main(void) {
  uint32_t cfg[CFG_WORDS] = {0}, out[OUT_WORDS] = {0};
  int32_t save[LEN(final_save)];
  CHECK(blood_thread_enter() == 0);
  uint64_t h = bxr_boot(cfg, LEN(cfg));
  CHECK(h && cfg[CFG_VERSION] == VERSION && (cfg[CFG_WANTS] & WANT_VR));
  CHECK(memcmp(cfg, expected_cfg, sizeof(cfg)) == 0);
  rental(h);
  uint32_t hash = frames(h, out);
  uint32_t geometry = scene(h, out);
  CHECK(geometry == GEOMETRY_HASH);
  CHECK(store_read(h, save, LEN(save)) == (int32_t)LEN(save));
  CHECK(memcmp(save, final_save, sizeof(save)) == 0);
  CALL(bxr_free(h));
  blood_thread_leave();
  printf("{\"titles\":%d,\"cashCents\":%d,\"receiptCents\":%d,\"saveWords\":%zu,"
         "\"frames\":%zu,\"instances\":%u,\"draws\":%u,\"triangles\":%u,"
         "\"meshes\":%u,\"materials\":%u,\"frameHash\":\"%08" PRIx32 "\","
         "\"geometryHash\":\"%08" PRIx32 "\"}\n",
         save[1], save[CASH], save[TOTAL], LEN(save), LEN(inputs), out[OUT_INSTANCES],
         out[OUT_DRAWS], out[OUT_TRIANGLES], out[OUT_MESH_COUNT], out[OUT_MATERIAL_COUNT],
         hash, geometry);
  return 0;
}
