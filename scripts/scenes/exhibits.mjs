// The original sculptures share their geometry between the hall and the close-up.
import {buildFireworks} from './fireworks.mjs';
import {buildRoom} from './room.mjs';
import {buildDragon} from './dragon.mjs';
import {buildFarm} from './farm.mjs';
import {buildStringlight} from './stringlight.mjs';

export function createExhibit(id){
  switch(id){
    case 'room': {
      const room=buildRoom();
      room.scale.setScalar(.554);
      return room;
    }
    case 'shanhai': {
      const dragon=buildDragon();
      dragon.rotation.y=.21;
      return dragon;
    }
    case 'fireworks': return buildFireworks();
    case 'farm': return buildFarm();
    case 'stringlight': return buildStringlight();
    default: return null;
  }
}
