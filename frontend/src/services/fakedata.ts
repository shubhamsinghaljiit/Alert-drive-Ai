export function generateMockSessions(count = 10) {
  const sessions = [];

  for (let i = 0; i < count; i++) {
    sessions.push({
      id: i + 1,
      date: new Date(Date.now() - i * 86400000),
      duration: `${Math.floor(Math.random() * 15) + 5} mins`,
      avgEAR: (0.2 + Math.random() * 0.1).toFixed(3),
      avgBlinkRate: Math.floor(Math.random() * 10) + 10,
      alertCount: Math.floor(Math.random() * 5),
    });
  }

  return sessions;
}
