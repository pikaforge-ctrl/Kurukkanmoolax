// The procedural town can move a building away from its planned map point.
export function alignLandmarks(landmarks, records) {
  for (const [key, name] of [
    ['college', 'N.S.S. Hindu College'],
    ['hotel', 'Hotel Aryaas'],
    ['padma', 'Padma Cafe Kurukkanmoola'],
    ['calicut', 'Calicut Chef Restaurant']
  ]) {
    const door = records[key]?.door;
    const marker = landmarks.find(m => m.name === name);
    if (marker && door) Object.assign(marker, {x: door.x, z: door.z});
  }
}
