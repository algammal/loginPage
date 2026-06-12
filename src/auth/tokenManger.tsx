//token manager is used to store the access token in memory. 
// It is a simple implementation and can be replaced with a more
//  robust solution if needed.we can use nextjs built in solution 
// later we can use nextjs or express and this file will be removed then 
let accessToken: string | null = null;

export const tokenManager = {
  get() {
    return accessToken;
  },

  set(token: string | null) {
    accessToken = token;
  },

  clear() {
    accessToken = null;
  },
};