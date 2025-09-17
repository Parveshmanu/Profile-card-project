import React from "react";

function ProfileCard({ name, age, bio, image }) {
  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.image} />
      <h2>{name}</h2>
      <p><b>Age:</b> {age}</p>
      <p>{bio}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "16px",
    textAlign: "center",
    background: "#fff",
  },
  image: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "12px",
  },
};

export default ProfileCard;
