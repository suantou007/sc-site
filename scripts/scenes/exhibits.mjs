// The original sculptures share their geometry between the hall and the close-up.
import {buildPlazaMini} from './plaza-mini.mjs';
import {buildRoom} from './room.mjs';
import {buildDragon} from './dragon.mjs';
import {buildFarm} from './farm.mjs';
import {buildAvenue} from './avenue.mjs';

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
    case 'fireworks': return buildPlazaMini();
    case 'farm': return buildFarm();
    case 'stringlight': return buildAvenue();
    default: return null;
  }
}
