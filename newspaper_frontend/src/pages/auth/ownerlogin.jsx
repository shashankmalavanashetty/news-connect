function OwnerLogin() {
    return (
        <div>
            <h1>Owner Login</h1>

            <form>
                <input
                    type="email"
                    placeholder="Enter Email"
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Enter Password"
                />

                <br /><br />

                <button type="submit">
                    Login
                </button>
            </form>
        </div>
    );
}

export default OwnerLogin;