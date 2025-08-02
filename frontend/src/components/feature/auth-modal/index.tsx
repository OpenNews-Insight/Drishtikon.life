import { FC, useEffect, useState } from "react";
import {
  Dialog,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { cn } from "@/lib/utils";
import { AuthModalProps } from "@/types";

export const AuthModal: FC<AuthModalProps> = ({ open, setOpen }) => {
  const [mode, setMode] = useState<"google" | "manual" | null>(null);
  const [phone, setPhone] = useState<string>("");
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otp, setOtp] = useState<string>("");
  const [otpError, setOtpError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setMode(null);
      setPhone("");
      setOtpSent(false);
      setOtp("");
      setOtpError(null);
    }
  }, [open]);

  const handleSendOtp = () => {
    if (/^01\d{9}$/.test(phone)) {
      setOtpSent(true);
      setOtp("");
      setOtpError(null);
    } else {
      setOtpError("সঠিক ফোন নম্বর দিন (১১ সংখ্যা, ০১ দিয়ে শুরু)");
    }
  };

  const handleVerifyOtp = () => {
    if (otp.length === 6) {
      setOtpError(null);
      setOpen(false);
    } else {
      setOtpError("৬ সংখ্যার ওটিপি দিন");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogOverlay />
      <DialogContent className="bg-background rounded-2xl shadow-lg border-2 px-4 pt-6 pb-5 max-w-md w-full">
        <DialogHeader>
          <div className="flex justify-center mb-3 relative">
            <span
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary/30 via-accent/30 to-orange-300/20 blur-xl h-16 w-16 z-0"
              aria-hidden="true"
            />
            <img
              src="/drishtikon-logo.png"
              alt="Drishtikon Logo"
              className="relative h-14 w-14 rounded-full border-2 border-primary z-10 bg-white shadow-lg"
            />
          </div>
          <DialogTitle className="text-[2rem] font-extrabold tracking-tight flex items-center justify-center text-primary mb-2 leading-tight drop-shadow-sm">
            স্বাগতম
          </DialogTitle>
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-10 h-[6px] rounded-full bg-gradient-to-r from-primary to-accent/80 shadow-md inline-block" />
            <span className="text-[15px] font-bold px-2 py-0.5 rounded-md bg-gradient-to-r from-primary/70 to-accent/70 text-white shadow">
              দৃষ্টিকোণ
            </span>
            <span className="w-10 h-[6px] rounded-full bg-gradient-to-l from-primary to-accent/80 shadow-md inline-block" />
          </div>
          {/* Sub-heads */}
          <DialogDescription className="text-base text-center mt-2 mb-1 opacity-100 text-muted-foreground font-medium drop-shadow-sm">
            আপনার প্রিয় সংবাদ পড়তে লগইন করুন
          </DialogDescription>
          <p className="text-[15px] text-center leading-tight text-accent font-semibold">
            দৃষ্টিকোণ প্ল্যাটফর্মের সকল সুবিধা উপভোগে এখনই লগইন করুন।
          </p>
        </DialogHeader>

        <div className="w-full h-px bg-muted mb-2" />

        {mode === null && (
          <div className="flex flex-col gap-4">
            <button
              onClick={() => setMode("google")}
              className="w-full flex items-center justify-center gap-4 hover:shadow-lg rounded-lg bg-white text-black px-3 py-[10px] text-base border border-border focus:outline-none outline-none shadow transition font-semibold "
            >
              <img
                src="/assets/google-icon.png"
                alt="Google Logo"
                className="h-6 w-6"
              />
              Google লগিন
            </button>
            <button
              onClick={() => setMode("manual")}
              className="w-full flex items-center justify-center gap-4 hover:shadow-lg rounded-lg bg-white text-black px-3 py-[10px] text-base border border-border shadow transition font-semibold focus:outline-none"
            >
              <span className="text-xl">📱</span>
              নাম্বার দিয়ে লগইন
            </button>
          </div>
        )}

        {mode === "google" && (
          <div className="flex flex-col gap-5 items-center">
            <button className="w-full flex items-center justify-center gap-4 hover:shadow-lg rounded-lg bg-white text-black px-3 py-[10px] text-base border border-border shadow transition font-semibold mb-1 focus:outline-none">
              <img
                src="/assets/google-icon.png"
                alt="Google Logo"
                className="h-6 w-6"
              />
              Google দিয়ে লগইন করুন
            </button>
            <button
              className="text-primary underline text-sm"
              onClick={() => setMode(null)}
            >
              অন্য উপায়
            </button>
          </div>
        )}

        {mode === "manual" && (
          <div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="phone-number"
                className="text-[15px] font-medium text-foreground"
              >
                আপনার মোবাইল নাম্বার
              </label>
              <input
                id="phone-number"
                type="tel"
                inputMode="numeric"
                pattern="01\d{9}"
                placeholder="01XXXXXXXXX"
                required
                value={phone}
                disabled={otpSent}
                onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ""))}
                className={cn(
                  "rounded-md border border-border py-2 px-3 w-full font-sans text-[15px] focus:outline-none",
                  otpError && "border-destructive"
                )}
              />
              {otpError && (
                <div className="text-destructive text-xs mt-1">{otpError}</div>
              )}
            </div>
            {otpSent ? (
              <div className="mt-6">
                <label className="font-medium text-[15px]">OTP লিখুন</label>
                <div className="flex flex-col items-center gap-2 mt-2">
                  <InputOTP
                    maxLength={6}
                    value={otp}
                    onChange={setOtp}
                    containerClassName="justify-center"
                    type="tel"
                    autoFocus
                  >
                    <InputOTPGroup>
                      {[0, 1, 2, 3, 4, 5].map((idx) => (
                        <InputOTPSlot
                          key={idx}
                          index={idx}
                          className="first:rounded-l-sm last:rounded-r-sm"
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                  {otpError && (
                    <div className="text-destructive text-xs">{otpError}</div>
                  )}
                </div>
                <button
                  className="w-full mt-5 bg-primary text-white rounded-lg px-3 py-2 font-semibold shadow hover:bg-primary/90 transition"
                  onClick={handleVerifyOtp}
                >
                  ওটিপি যাচাই করুন
                </button>
                <button
                  type="button"
                  className="w-full text-primary underline text-xs mt-2"
                  onClick={() => {
                    setOtpSent(false);
                    setOtp("");
                    setOtpError(null);
                  }}
                >
                  নতুন মোবাইল নাম্বার দিন
                </button>
              </div>
            ) : (
              <button
                className="w-full mt-6 bg-primary text-white rounded-lg px-3 py-2 font-semibold shadow hover:bg-primary/90 transition"
                onClick={handleSendOtp}
              >
                OTP পাঠান
              </button>
            )}
            <button
              className="w-full text-primary underline text-xs mt-4"
              onClick={() => setMode(null)}
            >
              অন্য উপায়
            </button>
          </div>
        )}

        <DialogFooter className="mt-5" />
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
