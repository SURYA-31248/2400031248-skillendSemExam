import Card from "../components/Card";
import Button from "../components/Button";


export default function ProfilePage() {
  return (
    <div style={{ padding: 40 }}>
      <Card background="#eaf7ff" padding={20}>
        <h3>Welcome User</h3>
        <p>Your profile info here.</p>
        <Button text="Edit Profile" color="#ff7f50" />
      </Card>
    </div>
  );
}
