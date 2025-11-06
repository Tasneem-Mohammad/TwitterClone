import React from 'react'

const ReplyModel = () => {
  return (
    <div>
      
    </div>
  )
}

export default ReplyModel


// import React, { useState } from "react";
// import Box from "@mui/material/Box";
// import Button from "@mui/material/Button";
// import Modal from "@mui/material/Modal";
// import { useNavigate } from "react-router-dom";
// import { Avatar } from "@mui/material";
// import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
// import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
// import ImageIcon from "@mui/icons-material/Image";
// import FmdGoodIcon from "@mui/icons-material/FmdGood";
// import { useFormik } from "formik";
// import TagFacesIcon from "@mui/icons-material/TagFaces";

// const style = {
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   width: 400,
//   bgcolor: "background.paper",
//   border: "none",
//   boxShadow: 24,
//   p: 4,
//   outline: "none",
//   borderRadius: 4,
// };

// export default function ReplyModel() {
//   const [open, setOpen] = useState(true); // start with modal open for demo
//   const handleOpen = () => setOpen(true);
//   const handleClose = () => setOpen(false);

//   const [selectedImage, setSelectedImage] = useState(null);

//   const handleSubmit = (values) => {
//     console.log("Form submitted:", values);
//   };

//   const formik = useFormik({
//     initialValues: {
//       content: "",
//       image: "",
//       tweetId: 3,
//     },
//     validate: (values) => {
//       const errors = {};
//       if (!values.content) {
//         errors.content = "Content is required";
//       }
//       return errors;
//     },
//     onSubmit: handleSubmit,
//   });

//   const handleClick = () => {
//     console.log("handle click");
//   };

//   const handleSelectImage = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       formik.setFieldValue("image", file);
//       setSelectedImage(file);
//     }
//   };

//   const navigate = useNavigate();

//   return (
//     <div>
//       <Modal
//         open={open}
//         onClose={handleClose}
//         aria-labelledby="reply-modal-title"
//         aria-describedby="reply-modal-description"
//       >
//         <Box sx={style}>
//           <div className="flex space-x-5">
//             <Avatar
//               onClick={() => navigate(`/profile/${3}`)}
//               className="cursor-pointer"
//               alt="username"
//               src="https://cdn.pixabay.com/photo/2024/02/28/07/42/european-shorthair-8601492_1280.jpg"
//             />

//             <div className="w-full">
//               {/* Header */}
//               <div className="flex justify-between items-center">
//                 <div className="flex items-center space-x-2 cursor-pointer">
//                   <span className="font-semibold">Tasneem Mohammad</span>
//                   <span className="text-gray-500 text-sm">@TasMohammad · 2m</span>
//                   <VerifiedUserIcon className="text-blue-500 w-4 h-4" />
//                 </div>

//                 <Button onClick={handleClick}>
//                   <MoreHorizIcon />
//                 </Button>
//               </div>

//               {/* Tweet being replied to */}
//               <div
//                 className="mt-2 cursor-pointer"
//                 onClick={() => navigate(`/tweet/${3}`)}
//               >
//                 <p className="mb-2">My fullstack project</p>
//               </div>
//             </div>
//           </div>

//           {/* Reply form */}
//           <section className="pb-10 mt-5">
//             <div className="flex space-x-3">
//               <Avatar
//                 alt="Username"
//                 src="https://thumbs.dreamstime.com/b/businessman-vector-icon-avatar-sign-man-business-suit-male-face-flat-design-man-avatars-profile-concept-concept-boss-85517342.jpg"
//               />
//               <div className="w-full">
//                 <form onSubmit={formik.handleSubmit}>
//                   <div>
//                     <input
//                       type="text"
//                       placeholder="What's happening?"
//                       className="border-none outline-none text-xl bg-transparent w-full"
//                       {...formik.getFieldProps("content")}
//                     />
//                     {formik.errors.content && formik.touched.content && (
//                       <span className="text-red-500">
//                         {formik.errors.content}
//                       </span>
//                     )}
//                   </div>

//                   <div className="flex justify-between items-center mt-3">
//                     <div className="flex space-x-5 items-center">
//                       <label className="flex items-center space-x-2 rounded-md cursor-pointer">
//                         <ImageIcon className="text-[#1d9bf0]" />
//                         <input
//                           type="file"
//                           name="imageFile"
//                           className="hidden"
//                           onChange={handleSelectImage}
//                         />
//                       </label>
//                       <FmdGoodIcon className="text-[#1d9bf0]" />
//                       <TagFacesIcon className="text-[#1d9bf0]" />
//                     </div>

//                     <div>
//                       <Button
//                         sx={{
//                           width: "100%",
//                           borderRadius: "29px",
//                           paddingY: "8px",
//                           paddingX: "20px",
//                           bgcolor: "#1e88e5",
//                           color: "white",
//                         }}
//                         variant="contained"
//                         type="submit"
//                       >
//                         reply
//                       </Button>
//                     </div>
//                   </div>
//                 </form>

//                 {/* Optional preview */}
//                 {selectedImage && (
//                   <div className="mt-3">
//                     <img
//                       src={URL.createObjectURL(selectedImage)}
//                       alt="preview"
//                       className="max-h-40 rounded-md"
//                     />
//                   </div>
//                 )}
//               </div>
//             </div>
//           </section>
//         </Box>
//       </Modal>
//     </div>
//   );
// }
