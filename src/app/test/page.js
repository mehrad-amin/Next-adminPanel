import React from "react";
const handleForm = async (formData) => {
  "use server";
  console.log(formData);
};

const page = () => {
  return (
    <form action={handleForm}>
      <input type="text" name="username" />
      <button>Send</button>
    </form>
  );
};

export default page;
