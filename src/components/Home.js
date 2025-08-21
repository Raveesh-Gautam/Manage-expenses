import axios from "axios";
import React, { useEffect, useState } from "react";
import styles from "./Home.module.css";

const API_KEY = "AIzaSyA2qhOy8bDx6bHrTidFpJoRmk5sIwuarr4";

const Home = () => {
  const token = localStorage.getItem('token');
  const [isComplete, setIsComplete] = useState(false);
  const [emailvarified, setEmailVarified] = useState(false);
  const [contact, setContact] = useState({
    name: "",
    url: "",
  });

  useEffect(() => {
    if (!token) return;

    const fetchUserData = async () => {
      try {
        const { data } = await axios.post(
          `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${API_KEY}`,
          { idToken: token }
        );

        const user = data.users?.[0];
        if (user) {
          setContact({
            name: user.displayName || "",
            url: user.photoUrl || "",
          });
          setEmailVarified(user.emailVerified); 
        }
      } catch (err) {
        console.error("Error fetching user data:", err);
      }
    };

    fetchUserData();
  }, [token]);

  const handleChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  const handleVerifyEmail = async () => {
    try {
      const { data } = await axios.post(
        `https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=${API_KEY}`,
        {
          requestType: "VERIFY_EMAIL",
          idToken: token,
        }
      );

      alert(`Email verification sent to: ${data.email}`);
    } catch (err) {
      console.error("Verification error:", err);
      alert("Verification failed: " + (err.response?.data?.error?.message || err.message));
    }
  };

  const handleUpdate = async () => {
    if (contact.name.trim().length <= 0 || contact.url.trim().length < 5) {
      alert("Please enter valid name and photo URL");
      return;
    }

    try {
      await axios.post(
        `https://identitytoolkit.googleapis.com/v1/accounts:update?key=${API_KEY}`,
        {
          idToken: token,
          displayName: contact.name,
          photoUrl: contact.url,
          returnSecureToken: true,
        }
      );

      alert("Profile updated successfully!");
      setIsComplete(true);
    } catch (err) {
      console.error("Update error:", err);
      alert("Update failed: " + (err.response?.data?.error?.message || err.message));
    }
  };

  return (
    <React.Fragment>
      <div className={styles.nav}>
        <div>Welcome to the Expense Tracker App</div>
        {!emailvarified && (
          <div>
            Your profile is incomplete{" "}
            <span className={styles.span} onClick={() => setIsComplete(true)}>
              Please complete
            </span>
          </div>
        )}
      </div>
{emailvarified && <p className={styles.verifiedMessage}>Add Your Expenses Here</p>}
      <div className={styles.contact}>
        {isComplete && (
          <div className={styles.contactForm}>
            <div className={styles.buttonGroup}>
              <h2 className={styles.heading}>Contact Details</h2>
              <button
                className={`${styles.button} ${styles.cancel}`}
                onClick={() => setIsComplete(false)}
              >
                Cancel
              </button>
            </div>
            <div className={styles.han_label}>
              <label>
                Full Name
                <input
                  type="text"
                  name="name"
                  value={contact.name}
                  onChange={handleChange}
                />
              </label>
              <label>
                Profile Photo URL
                <input
                  type="text"
                  name="url"
                  value={contact.url}
                  onChange={handleChange}
                />
              </label>
            </div>
            <div className={styles.buttonGroup}>
              <button
                className={`${styles.button} ${styles.update}`}
                onClick={handleUpdate}
              >
                Update
              </button>
              {!emailvarified && (
                <button
                  className={`${styles.button} ${styles.update}`}
                  onClick={handleVerifyEmail}
                >
                  Verify Email
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      <hr />
    </React.Fragment>
  );
};

export default Home;
