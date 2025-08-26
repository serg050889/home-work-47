import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Input from "./Input";

// Схема валідації
const validationSchema = Yup.object({
    name: Yup.string()
        .min(2, "Мінімум 2 символи")
        .required("Обов'язкове поле"),
    email: Yup.string()
        .email("Невірний формат email")
        .required("Обов'язкове поле"),
    password: Yup.string()
        .min(6, "Мінімум 6 символів")
        .required("Обов'язкове поле"),
});

const MyForm = () => {
    return (
        <Formik
            initialValues={{ name: "", email: "", password: "" }}
            validationSchema={validationSchema}
            onSubmit={(values, { resetForm }) => {
                console.log("Форма відправлена:", values);
                alert(`Вітаю, ${values.name}! Форма успішно відправлена ✅`);
                resetForm();
            }}
        >
            {({ errors, touched }) => (
                <Form className="max-w-sm mx-auto bg-white p-6 rounded shadow">
                    <h2 className="text-xl font-bold mb-4">Реєстрація</h2>

                    <Field
                        name="name"
                        as={Input}
                        type="text"
                        label="Ім'я"
                        error={touched.name && errors.name}
                    />

                    <Field
                        name="email"
                        as={Input}
                        type="email"
                        label="Електронна пошта"
                        error={touched.email && errors.email}
                    />

                    <Field
                        name="password"
                        as={Input}
                        type="password"
                        label="Пароль"
                        error={touched.password && errors.password}
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
                    >
                        Відправити
                    </button>
                </Form>
            )}
        </Formik>
    );
};

export default MyForm;