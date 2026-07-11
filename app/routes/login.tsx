// app/routes/login.tsx (atau app/routes/_index.tsx)

import { Form, useActionData, useNavigation } from "react-router";

export async function action({ request }: { request: Request }) {
  console.log("Action dipanggil!"); // Debug log

  const formData = await request.formData();
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;

  console.log("Data diterima:", { name, email }); // Debug log

  return {
    success: true,
    message: `Data Berhasil Disimpan`,
    data: { name, email },
  };
}

export default function Login() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  console.log("Component render, actionData:", actionData);

  return (
    <div>
      <Form method="POST">
        <div className="mx-24 my-24 border p-4">
          {/* Tampilkan pesan sukses */}
          {actionData?.success && (
            <div className="border text-white p-3 mb-4 rounded">
              {actionData.message}
            </div>
          )}

          <div className="flex flex-col mb-4">
            <label htmlFor="name">Nama</label>
            <input
              type="text"
              name="name"
              id="name"
              className="border px-4 py-1"
            />
          </div>
          <div className="flex flex-col mb-4">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              name="email"
              id="email"
              className="border px-4 py-1"
            />
          </div>
          <button
            type="submit"
            className="border px-4 py-1 w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Menyimpan..." : "Submit"}
          </button>
        </div>
      </Form>

      {actionData?.data && (
        <div>
          <p>Nama: {actionData.data.name}</p>
          <p>Email: {actionData.data.email}</p>
        </div>
      )}

      <p>Message: {actionData?.message}</p>
      <p>Status: {actionData?.success ? "berhasil" : "gagal"}</p>
    </div>
  );
}
