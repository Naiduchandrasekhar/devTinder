const adminAuth = (req, res, next) => {
    const token = "xyz";
    const isAdminAuthroized = token === "xyz";
    if(!isAdminAuthroized) {
        res.status(403).send("Unauthorized access");
    } else {
        console.log("Authorized access granted!");
        next();
    }
};

const userAuth = (req, res, next) => {
    const token = "xyz";
    const isUserAuthorized = token === "xyz";
    if(!isUserAuthorized) {
        res.status(403).send("Unauthorized access");
    } else {
        console.log("Authorized access granted!");
        next();
    }
};

module.exports = { adminAuth, userAuth };