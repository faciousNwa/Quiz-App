// Mobile & iOS Haptic Feedback Controller

export function triggerHaptic(type = "light") {
  if (typeof window === "undefined" || !("vibrate" in navigator)) return;

  try {
    switch (type) {
      case "light":
        // Soft tactile tap for option selection
        navigator.vibrate(10);
        break;
      case "success":
        // Double pulse for correct answers & unlocks
        navigator.vibrate([15, 30, 20]);
        break;
      case "error":
        // Low buzzing pulse for wrong answers
        navigator.vibrate([35, 20, 35]);
        break;
      case "medium":
        // Medium tap for mode changes & lifelines
        navigator.vibrate(22);
        break;
      default:
        navigator.vibrate(15);
        break;
    }
  } catch {
    // Vibration ignored if restricted or unsupported
  }
}

