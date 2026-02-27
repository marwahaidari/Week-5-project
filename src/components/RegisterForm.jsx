import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "./RegisterForm.css";
// ✅ Yup Schema
const schema = yup.object().shape({
    fullName: yup
        .string()
        .required("Full Name is required")
        .min(3, "Full Name must be at least 3 characters"),

    email: yup
        .string()
        .required("Email is required")
        .email("Invalid email format"),

    password: yup
        .string()
        .required("Password is required")
        .min(8, "Password must be at least 8 characters")
        .matches(/\d/, "Password must contain at least 1 number"),

    confirmPassword: yup
        .string()
        .required("Confirm Password is required")
        .oneOf([yup.ref("password"), null], "Passwords must match"),

    terms: yup
        .boolean()
        .oneOf([true], "You must accept the Terms & Conditions"),
});

const RegisterForm = () => {
    const [success, setSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    const onSubmit = (data) => {
        console.log(data);
        setSuccess(true);
    };

    return (
        <div className="register-form" style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "sans-serif" }}>
            <h2>Register</h2>

            {success && <p className="success" style={{ color: "green" }}>Registration Successful!</p>}

            <form onSubmit={handleSubmit(onSubmit)}>
                <div style={{ marginBottom: "10px" }}>
                    <label>Full Name</label>
                    <input {...register("fullName")} />
                    <p style={{ color: "red" }}>{errors.fullName?.message}</p>
                </div>

                <div style={{ marginBottom: "10px" }}>
                    <label>Email</label>
                    <input {...register("email")} />
                    <p style={{ color: "red" }}>{errors.email?.message}</p>
                </div>

                <div style={{ marginBottom: "10px" }}>
                    <label>Password</label>
                    <input type="password" {...register("password")} />
                    <p style={{ color: "red" }}>{errors.password?.message}</p>
                </div>

                <div style={{ marginBottom: "10px" }}>
                    <label>Confirm Password</label>
                    <input type="password" {...register("confirmPassword")} />
                    <p style={{ color: "red" }}>{errors.confirmPassword?.message}</p>
                </div>

                <div style={{ marginBottom: "10px" }}>
                    <label>
                        <input type="checkbox" {...register("terms")} />
                        I accept the Terms & Conditions
                    </label>
                    <p style={{ color: "red" }}>{errors.terms?.message}</p>
                </div>

                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default RegisterForm;