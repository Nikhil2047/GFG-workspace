const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema(
    {
        url:{
            type:String,
            required:true
        },
        postType:{
            type:String,
            required:true
        },
        user:{
            type:mongoose.Types.ObjectId,
            ref:"users"
        },
        likes:[
            {
                type:mongoose.Types.ObjectId,
                ref:"users"
            },
        ],
    },
    {timestamps:true}
)

// PostSchema.virtual("likeCount").get(function(){
//     return this.likes.length;
// })

// PostSchema.set("toJSON",{virtuals:true});
// PostSchema.set("toObject",{virtuals:true})

const Post = mongoose.model("posts",PostSchema);

module.exports= Post;