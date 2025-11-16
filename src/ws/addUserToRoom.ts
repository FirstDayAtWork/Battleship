import type { DB_User, Room } from '../database/database.ts';

export function addUserToRoom(
  rooms: Room[],
  roomIndex: string | number,
  curretUser: DB_User | undefined,
) {
  if (curretUser) {
    let currentUserRoom = rooms.find((room) =>
      room.roomUsers.find((user) => user.name === curretUser.username),
    );

    if (currentUserRoom) {
      currentUserRoom.roomUsers = currentUserRoom.roomUsers.filter(
        (room) => room.name !== curretUser.username,
      );
    }

    const targetRoom = rooms.find((room) => room.roomId === roomIndex);

    if (targetRoom) {
      //   if (targetRoom.roomUsers.length === 2) {
      //     console.log('Room is already full');
      //     return;
      //   }

      targetRoom.roomUsers.push({
        name: curretUser.username,
        index: targetRoom.roomUsers.length + 1,
      });
    }

    return targetRoom?.roomUsers;
  }
}
