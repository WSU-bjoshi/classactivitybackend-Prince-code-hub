export function requireRole(...allowedRoles){
    return(req,res,next) =>{
        if(!req.user){
            return res.status(401).json({
                error:"Unauthorized",
            });
        }
        if(!allowedRoles.includes(req.user.user_role)){
            return res.status(403).json({
                error:"Forbidden - Insufficient Permissions",
            });
        }
        next();
    };
}