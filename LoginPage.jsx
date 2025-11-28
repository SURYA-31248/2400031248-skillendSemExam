import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";


export default function LoginPage() {
  return (
    <div style={{ padding: 40 }}>
      <Card background="#ffffff">
        <h3>Login</h3>
        <Input placeholder="Email" />
        <Input placeholder="Password" type="password" />
        <div style={{ marginTop: 10 }}>
          <Button text="Login" color="#2ecc71" />
        </div>
      </Card>
    </div>
  );
}
