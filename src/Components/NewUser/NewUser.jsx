import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Form } from "../Form/Form";
import {
  addNewUserToLocalStorage,
  getUsersFromLocalStorage,
  saveUserDataToLocalStorage,
} from "../functions/functions";
import { settings } from "../Settings/settings";
import "./NewUser.css";

export function NewUser({ show, onClose, setUsers, setSelectedUser }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const emptyUser = settings.defaultUser;

  const getDetails = (data) => setFormData(data);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!Object.keys(formData).length) return; // nimic completat

    const profiles = getUsersFromLocalStorage().profiles;
    const ids = Object.keys(profiles).map(Number);
    const newId = ids.length ? Math.max(...ids) + 1 : 0;

    const newUser = { ...formData, id: newId };

    addNewUserToLocalStorage(newUser);
    saveUserDataToLocalStorage(newUser.id);

    setUsers?.(getUsersFromLocalStorage());
    setSelectedUser?.(newUser.id);

    onClose();
    navigate("/selectUser", { state: { selectedUserId: newUser.id } });
  };

  const handleSelectUser = () => {
    onClose();
    navigate("/selectUser");
  };
    return (
        <>
            {show && (
                <div className="modal show d-block" tabIndex="-1">
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content modal-content-user mt-5">
                            <div className="modal-header">
                                <h2 className="modal-title">
                                    {t("newUser.title")}
                                </h2>

                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={onClose}
                                ></button>
                            </div>

                            <div className="modal-body mt-5">

                                <form onSubmit={handleFormSubmit} className="w-100">
                                    <Form
                                        getDetails={getDetails}
                                        userData={emptyUser}
                                    />

                                    <div className="modal-footer"></div>
                                    <div className="d-flex justify-content-end gap-2 mt-3">
                                        <button
                                            type="button"
                                            onClick={handleSelectUser}
                                            className="btn btn-secondary"
                                        >
                                            {t("report.userSelectionButton")}
                                        </button>
                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                        // setUsers={setUsers}
                                        >
                                            {t("form.saveButton")}
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            data-bs-dismiss="modal"
                                            onClick={onClose}
                                        >
                                            {t("common.buttons.cancelButton")}
                                        </button>
                                    </div>
                                </form>
                            </div>

                        </div>
                    </div>
                </div>
            )}
        </>
    );
}