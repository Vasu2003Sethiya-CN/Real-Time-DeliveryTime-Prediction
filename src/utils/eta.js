export function calculateETA(locationCount) {
  const avgSpeedPerUpdate = 0.5; // km per update (fake)
  const remainingDistance = Math.max(10 - locationCount * avgSpeedPerUpdate, 0);
  return Math.ceil(remainingDistance);
}
