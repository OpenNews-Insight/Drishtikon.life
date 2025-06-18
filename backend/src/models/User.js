const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    userId: { type: String, unique: true },
    globalUserId: { type: [String] },
    authMethod: {
      type: String,
      enum: ["GOOGLE", "DESO", "LOCAL"],
    },
    bubblesPerPage: { type: Number, default: 100 },
    paymentInfo: [
      {
        email: {
          type: String,
          validate: {
            validator: function (v) {
              return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(v);
            },
            message: (props) => `${props.value} is not a valid email!`,
          },
        },
        toolsName: { type: String },
        useCase: { type: String },
        description: { type: String },
        link: { type: String },
        isPaymentDone: { type: Boolean },
      },
    ],
    isActive: { type: Boolean, default: true },
    accessTokens: [{ type: String, default: null }],
  },
  { timestamps: true }
);

// Modify the toJSON transformation to exclude accessTokens and isActive
userSchema.set("toJSON", {
  transform: (doc, ret, options) => {
    delete ret.accessTokens; // Remove accessTokens field from the JSON response
    delete ret.isActive; // Remove isActive field from the JSON response
    return ret;
  },
});

module.exports = mongoose.model("User", userSchema);
