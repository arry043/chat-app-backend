async function logout (request, response) {
    try {
        const cookieOptions = {
            http : true,
            secure : true
        }

        return response.clearCookie("token", cookieOptions).status(200).json({    
            message: "Logout successfully",
            logout: true
        })
    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true
        })
    }
}

module.exports = logout