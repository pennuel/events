const userCreds = 'user';

const getUserDetails = () => {
  if (typeof window !== "undefined") {
    const user = localStorage.getItem(userCreds);
    return user && user !== '' ? JSON.parse(user) : null;
  }
  return null;
}

const signOut = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(userCreds);
    console.log("User signed out, localStorage cleared");
  }
}

export const eventStorage = {
  signOut,
  getUserDetails,
}


