const mongoose = require('mongoose')


const backlistTokenSchema = new mongoose.Schema({
    token:{
        type: String,
        required: [ true, "token is required to be added in blacklist" ]
    }
}, {
    timestamps: true
})

const tokenBlacklistModel = mongoose.model("blacklistTokens", backlistTokenSchema)

module.exports = tokenBlacklistModel