// Longer arms for anyone who can't lean in: seated players, shorter players, small play spaces.
// Close to the body a hand is exactly where it is. Further out it travels a little more than it really does.
import * as abi from '../../vendor/blood-xr/host/abi.js'

const NEAR=.22,FULL=.5

export function stretch(input,arm){
  if(!(arm>1))return
  const h=abi.IN_HEAD,[x,y,z,w]=input.subarray(h+3,h+7)
  // Shoulders turn with the head, but never tilt with it.
  const yaw=Math.atan2(2*(x*z+w*y),1-2*(x*x+y*y)),c=Math.cos(yaw),s=Math.sin(yaw)
  for(let side=0;side<2;side++){
    const at=abi.IN_HANDS+side*abi.HAND_STRIDE,tracked=input[at+abi.HAND_TRACKED]
    // A hand out of sight keeps the pose it was given last, which has been stretched already.
    if(!(tracked&abi.TRACKED_GRIP))continue
    const out=side?.17:-.17,grip=at+abi.HAND_GRIP
    const d=[input[grip]-input[h]-out*c,input[grip+1]-input[h+1]+.2,input[grip+2]-input[h+2]+out*s]
    const far=Math.hypot(...d),k=(arm-1)*Math.max(0,Math.min(1,(far-NEAR)/(FULL-NEAR)))
    const move=p=>{for(let i=0;i<3;i++)input[p+i]+=d[i]*k}
    move(grip)
    if(tracked&abi.TRACKED_AIM)move(at+abi.HAND_AIM)
    if(tracked&abi.TRACKED_JOINTS)for(let j=0;j<abi.JOINT_COUNT;j++)move(at+abi.HAND_JOINTS+j*abi.JOINT_STRIDE)
  }
}
