import { Avatar, Button } from "@mui/material";
import { useFormik } from "formik";
import React, { useState } from "react";
import * as Yup from "yup";
import ImageIcon from "@mui/icons-material/Image";
import FmdGoodIcon from "@mui/icons-material/FmdGood";
import TagFacesIcon from "@mui/icons-material/TagFaces";
import TweetCard from "./TweetCard";

const validationSchema = Yup.object({
  content: Yup.string()
    .max(280, "Content should not exceed 280 characters")
    .required("Content is required"),
  image: Yup.mixed(), // file instead of forcing URL
});

const HomeSection = () => {
  const [selectImage, setSelectedImage] = useState(null);

  const handleSubmit = (values) => {
    console.log("values", values); // ✅ logs content + file
    if (values.image) {
      console.log("Preview URL:", URL.createObjectURL(values.image)); // ✅ optional
    }
  };

  const formik = useFormik({
    initialValues: {
      content: "",
      image: null,
    },
    onSubmit: handleSubmit,
    validationSchema,
  });

  const handleSelectImage = (event) => {
    const file = event.target.files[0];
    if (file) {
      formik.setFieldValue("image", file);
      setSelectedImage(file);
    }
  };

  return (
    <div className="space-y-5">
      <section>
        <h1 className="py-5 font-bold text-xl opacity-90">Home</h1>
      </section>
      <section className={'pb-10'}>
        <div className="flex space-x-3">
          <Avatar
            alt="Username"
            src="https://thumbs.dreamstime.com/b/businessman-vector-icon-avatar-sign-man-business-suit-male-face-flat-design-man-avatars-profile-concept-concept-boss-85517342.jpg"
          />
          <div className="w-full">
            <form onSubmit={formik.handleSubmit}>
              <div>
                <input
                  type="text"
                  placeholder="What's happening?"
                  className="border-none outline-none text-xl bg-transparent w-full"
                  {...formik.getFieldProps("content")}
                />
                {formik.errors.content && formik.touched.content && (
                  <span className="text-red-500">{formik.errors.content}</span>
                )}
              </div>
              <div className="flex justify-between items-center mt-3">
                <div className="flex space-x-5 items-center">
                  <label className="flex items-center space-x-2 rounded-md cursor-pointer">
                    <ImageIcon className="text-[#1d9bf0]" />
                    <input
                      type="file"
                      name="imageFile"
                      className="hidden"
                      onChange={handleSelectImage}
                    />
                  </label>
                  <FmdGoodIcon className="text-[#1d9bf0]" />
                  <TagFacesIcon className="text-[#1d9bf0]" />
                </div>

                <div>
                  <Button
                    sx={{
                      width: "100%",
                      borderRadius: "29px",
                      paddingY: "8px",
                      paddingX: "20px",
                      bgcolor: "#1e88e5",
                      color: "white",
                    }}
                    variant="contained"
                    type="submit"
                  >
                    Post
                  </Button>
                </div>
              </div>
            </form>

            {/* Optional preview */}
            {selectImage && (
              <div className="mt-3">
                <img
                  src={URL.createObjectURL(selectImage)}
                  alt="preview"
                  className="max-h-40 rounded-md"
                />
              </div>
            )}
          </div>
        </div>
      </section>


      <section>
  {[1,1,1,1].map((item, index) => (
    <TweetCard key={index} />
  ))}
</section>

    </div>


  );
};

export default HomeSection;
