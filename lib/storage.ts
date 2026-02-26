export function saveLocalWorkout(data: any) {
  localStorage.setItem("currentWorkout", JSON.stringify(data));
}

export function loadLocalWorkout() {
  const data = localStorage.getItem("currentWorkout");

  return data ? JSON.parse(data) : {};
}
