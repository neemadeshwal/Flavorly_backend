import admin from "firebase-admin";
import { CLIENT_EMAIL, PRIVATE_KEY, PROJECT_ID } from "../constants";
import { getAuth } from "firebase-admin/auth";

const config = {
  credential: admin.credential.cert({
    projectId: PROJECT_ID,
    privateKey: PRIVATE_KEY,
    clientEmail: CLIENT_EMAIL,
  }),
};

export const firebase = admin.apps.length
  ? admin.app()
  : admin.initializeApp(config);

export const getUid = async (
  authToken: string
): Promise<{ authenticated: boolean; uid: string }> => {
  try {
    console.log(authToken, "auth token token");
    const decodedToken = await getAuth().verifyIdToken(authToken);
    console.log(decodedToken, "decoded token");

    if (decodedToken) {
      return { authenticated: true, uid: decodedToken.uid };
    }
    return { authenticated: false, uid: "" };
  } catch (error) {
    console.log(error, "an error occurfed");
    return { authenticated: false, uid: "" };
  }
};
