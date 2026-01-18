const traficLightController = (currentSignal, isEmergencyVehicleAproaching) => {
  // first priority

  if (isEmergencyVehicleAproaching === true) {
    return "IMMEDIATE GREEN";
  }

  // rule two

  switch (currentSignal) {
    case "RED":
      return "STOP";
    case "YELLOW":
      return "PREPARE TO STOP";
    case "GREEN":
      return "GO";
    default:
      return "INVALID SIGNAL";
  }
};

console.log(traficLightController("RED", false)); // STOP
console.log(traficLightController("YELLOW", false)); // PREPARE TO STOP
console.log(traficLightController("RED", true)); // IMMEDIATE GREEN
console.log(traficLightController("GREEN", false)); // GO
console.log(traficLightController("PINK", false)); // INVALID SIGNAL
console.log(traficLightController("PINK", true)); //IMMEDIATE GREEN  (emergency vehicle get priority)
