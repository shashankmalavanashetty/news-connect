import { Link } from "react-router-dom";

function LoginSelection() {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginTop: "50px"
            }}
        >
            <h1>Select Login Type</h1>

            <div
                style={{
                    display: "flex",
                    gap: "20px",
                    marginTop: "30px"
                }}
            >
                <Link to="/owner-login">
                    <button>Owner Login</button>
                </Link>

                <Link to="/delivery-login">
                    <button>Delivery Boy Login</button>
                </Link>

                <Link to="/subscriber-login">
                    <button>Subscriber Login</button>
                </Link>
            </div>
        </div>
    );
}

export default LoginSelection;