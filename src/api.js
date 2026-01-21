
export const authToken = import.meta.env.VITE_VIDEOSDK_TOKEN;

export const createMeeting = async ({ token }) => {
  const res = await fetch(`https://api.videosdk.live/v2/rooms`, {
    method: "POST",
    headers: {
      authorization: `${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({}),
  });

  const { roomId } = await res.json();
  return roomId;
};

export const validateMeeting = async ({ token, meetingId }) => {
  const res = await fetch(`https://api.videosdk.live/v2/rooms/validate/${meetingId}`, {
    method: "GET",
    headers: {
      authorization: `${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();
  return data.roomId ? true : false;
};
