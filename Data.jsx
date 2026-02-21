import React, { useEffect, useState } from "react";
import { ref, set, onValue, remove } from "firebase/database";
import { database } from "./firebase";
import { User, Mail, Pencil, Trash2 } from "lucide-react";

export default function Data() {
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [userList, setUserList] = useState({});
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const usersRef = ref(database, "users");
    onValue(usersRef, (snapshot) => {
      setUserList(snapshot.val() || {});
    });
  }, []);

  const handleSubmit = async () => {
    if (!nameInput.trim() || !emailInput.trim()) return;

    const uniqueId = selectedId ? selectedId : Date.now();

    await set(ref(database, `users/${uniqueId}`), {
      name: nameInput,
      email: emailInput,
    });

    setNameInput("");
    setEmailInput("");
    setSelectedId(null);
  };

  const handleEdit = (id) => {
    setNameInput(userList[id].name);
    setEmailInput(userList[id].email);
    setSelectedId(id);
  };

  const handleDelete = async (id) => {
    await remove(ref(database, `users/${id}`));
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center px-6 py-12">
      <div className="w-full max-w-4xl space-y-12">

        <div className="text-center space-y-4">
          <h1 className="text-4xl font-light tracking-wide">
            User Management
          </h1>
          <div className="h-px bg-white/20 w-full"></div>
        </div>

        <div className="space-y-8">

          <div className="flex items-center border-b border-white/30 focus-within:border-white transition">
            <User size={18} className="text-white/50 mr-4" />
            <input
              type="text"
              placeholder="Full Name"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full bg-transparent py-3 focus:outline-none placeholder-white/40"
            />
          </div>

          <div className="flex items-center border-b border-white/30 focus-within:border-white transition">
            <Mail size={18} className="text-white/50 mr-4" />
            <input
              type="email"
              placeholder="Email Address"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full bg-transparent py-3 focus:outline-none placeholder-white/40"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full border border-white py-3 text-sm uppercase tracking-widest hover:bg-white hover:text-black transition duration-300"
          >
            {selectedId ? "Update User" : "Save User"}
          </button>
        </div>

        <div className="h-px bg-white/20"></div>

        <div>
          {Object.keys(userList).length === 0 ? (
            <p className="text-center text-white/40">
              No users available
            </p>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/20 text-white/60 text-xs uppercase tracking-widest">
                  <th className="py-4 text-left">Name</th>
                  <th className="py-4 text-left">Email</th>
                  <th className="py-4 text-end">Actions</th>
                </tr>
              </thead>

              <tbody>
                {Object.entries(userList).map(([id, user]) => (
                  <tr
                    key={id}
                    className="border-b border-white/10 hover:bg-white/5 transition"
                  >
                    <td className="py-4 align-middle">{user.name}</td>
                    <td className="py-4 align-middle">{user.email}</td>

                    <td className="py-4 align-middle">
                      <div className="flex justify-end items-center gap-6">
                        <button
                          onClick={() => handleEdit(id)}
                          className="flex items-center justify-center text-white/60 hover:text-white transition"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(id)}
                          className="flex items-center justify-center text-white/60 hover:text-white transition"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
}