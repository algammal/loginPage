export const generateAccessToken = (
    userId: number,
    role: string
) => {
    return btoa(
        JSON.stringify({
            sub: userId,
            role,
            exp: Date.now() + 15 * 60 * 1000,
        })
    );
};

export const generateRefreshToken = (
    userId: number
) => {
    return btoa(
        JSON.stringify({
            sub: userId,
            type: "refresh",
            exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
        })
    );
};