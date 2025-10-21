import { useForm, ValidationError } from "@formspree/react";
import { toast } from 'react-toastify';
import { motion } from "motion/react";

const Contact = () => {
    const notify = () => toast("Form submitted successfully!");
    const [state, handleSubmit] = useForm("xjkadeer");

        if (state.succeeded) {
            return <p>Form submitted</p>
        }

  return (
    <motion.div
    initial={{opacity: 0, x: -200}} whileInView={{opacity: 1, x: 0, transition: {duration: 1.5}}} 
      id="Contact"
      className="
        overflow-hidden
        w-full
        p-6 py-20
        text-center
        lg:px-32
      "
    >
      <h1
        className="
            mb-2
            text-2xl font-bold text-center
            sm:text-4xl
          "
      >
        Contact{" "}
        <span
          className="
            font-light
            underline underline-offset-4 decoration-1
          "
        >
          Us
        </span>
      </h1>
      <p
        className="
            max-w-80
            mb-12 mx-auto
            text-gray-500 text-center
            capitalize
          "
      >
        Ready to make a move? Let's build your future together!
      </p>
      <form
        action="https://formspree.io/f/xjkadeer"
        method="POST"
        onSubmit={{handleSubmit, notify}}
        className="
            max-w-2xl
            mx-auto pt-8
            text-gray-600
          "
      >
        <div
          className="
                flex flex-wrap
              "
        >
          <div
            className="
                    w-full
                    text-left
                    capitalize
                    md:w-1/2
                  "
          >
            Your name
            <input
              type="text"
              placeholder="Your Name"
              name="name"
              required
              className="
                    w-full
                    py-3 px-4 mt-2
                    border border-gray-300
                    rounded
                  "
            />
            <ValidationError
              prefix="Name"
              field="name"
              errors={state.errors}
            />
          </div>
          <div
            className="
                    w-full
                    text-left
                    capitalize
                    md:w-1/2 md:pl-4
                  "
          >
            Your email
            <input
              type="email"
              placeholder="Your Email"
              name="email"
              required
              className="
                    w-full
                    py-3 px-4 mt-2
                    border border-gray-300
                    rounded
                  "
            />
            <ValidationError 
        prefix="Email" 
        field="email"
        errors={state.errors}
      />
          </div>
        </div>
        <div
          className="
                my-6
                text-left
              "
        >
          Message
          <textarea
            name="message"
            placeholder="Message"
            required
            className="
                    w-full h-48
                    py-3 px-4 mt-2
                    border border-gray-300
                    resize-none
                    rounded
                  "
          ></textarea>
          <ValidationError 
        prefix="Message" 
        field="message"
        errors={state.errors}
      />
        </div>
        <button
          disabled={state.submitting}
          className="
                px-12 py-2 mb-10
                text-white
                bg-blue-600
                rounded
              "
        >
          Send Message
        </button>
      </form>
    </motion.div>
  );
};
export default Contact;
