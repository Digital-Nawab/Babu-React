import { useState } from "react";
import axios from "axios";
import { Typography, Input, Button } from "@material-tailwind/react";
import { EyeSlashIcon, EyeIcon } from "@heroicons/react/24/solid";
import StudentLayout from "../layout/StudentLayout";
import toast from "react-hot-toast";

export function UpdatePassword() {
  const [passwordShown, setPasswordShown] = useState(false);
  const [formData, setFormData] = useState({
    current_password: "",
    new_password: "",
    new_password_confirmation: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const togglePasswordVisiblity = () => setPasswordShown((cur) => !cur);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const id = toast.loading("Updating Password .. ");
    setError("");
    setSuccess("");

    if (
      !formData.current_password ||
      !formData.new_password ||
      !formData.new_password_confirmation
    ) {
      setError("All fields are required.");
      return;
    }

    if (formData.new_password !== formData.new_password_confirmation) {
      setError("New password and confirmation do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "https://admin.babuedu.com/api/student/update-password",
        {
          current_password: formData?.current_password,
          new_password: formData?.new_password,
          new_password_confirmation: formData?.new_password_confirmation,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("panelToken")}`, // Add your token here
          },
        }
      );
      toast.success(response.data.message, { id });
      setSuccess("Password updated successfully!");
    } catch (error) {
      error?.response?.data?.errors.map((item) => {
        toast.error(item, { id });
      });
      setError(
        error.response?.data?.message || "Failed to update password. Try again."
      );
    }

    setLoading(false);
  };

  return (
    <StudentLayout>
      <section className="grid text-center items-center p-8">
        <div>
          <Typography variant="h3" color="blue-gray" className="mb-2">
            Change Password
          </Typography>
          <Typography className="mb-4 text-gray-600 font-normal text-[18px]">
            Enter your old-password and new-password to update password
          </Typography>

          {error && <p className="text-red-500">{error}</p>}
          {success && <p className="text-green-500">{success}</p>}

          <form
            onSubmit={handleSubmit}
            className="mx-auto max-w-[24rem] text-left"
          >
            <div className="mb-4">
              <label htmlFor="current_password">
                <Typography
                  variant="small"
                  className="mb-2 block font-medium text-gray-900"
                >
                  Your Old Password
                </Typography>
              </label>
              <Input
                id="current_password"
                color="gray"
                size="lg"
                type="password"
                name="current_password"
                value={formData.current_password}
                onChange={handleChange}
                placeholder="Old password"
                className="w-full placeholder:opacity-100 focus:border-t-primary border-t-blue-gray-200"
                labelProps={{ className: "hidden" }}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="new_password">
                <Typography
                  variant="small"
                  className="mb-2 block font-medium text-gray-900"
                >
                  New Password
                </Typography>
              </label>
              <Input
                id="new_password"
                size="lg"
                placeholder="New password"
                name="new_password"
                value={formData.new_password}
                onChange={handleChange}
                className="w-full placeholder:opacity-100 focus:border-t-primary border-t-blue-gray-200"
                type={passwordShown ? "text" : "password"}
                icon={
                  <i
                    onClick={togglePasswordVisiblity}
                    className="cursor-pointer"
                  >
                    {passwordShown ? (
                      <EyeIcon className="h-5 w-5" />
                    ) : (
                      <EyeSlashIcon className="h-5 w-5" />
                    )}
                  </i>
                }
              />
            </div>

            <div className="mb-4">
              <label htmlFor="new_password_confirmation">
                <Typography
                  variant="small"
                  className="mb-2 block font-medium text-gray-900"
                >
                  Confirm New Password
                </Typography>
              </label>
              <Input
                id="new_password_confirmation"
                size="lg"
                placeholder="Confirm new password"
                name="new_password_confirmation"
                value={formData.new_password_confirmation}
                onChange={handleChange}
                className="w-full placeholder:opacity-100 focus:border-t-primary border-t-blue-gray-200"
                type={passwordShown ? "text" : "password"}
                icon={
                  <i
                    onClick={togglePasswordVisiblity}
                    className="cursor-pointer"
                  >
                    {passwordShown ? (
                      <EyeIcon className="h-5 w-5" />
                    ) : (
                      <EyeSlashIcon className="h-5 w-5" />
                    )}
                  </i>
                }
              />
            </div>

            <Button
              type="submit"
              color="gray"
              size="lg"
              className="mt-6"
              fullWidth
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Password"}
            </Button>
          </form>
        </div>
      </section>
    </StudentLayout>
  );
}

export default UpdatePassword;
