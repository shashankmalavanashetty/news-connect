import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginSelection from "../pages/Auth/LoginSelection";
import OwnerLogin from "../pages/Auth/OwnerLogin";
import DeliveryBoyLogin from "../pages/Auth/DeliveryBoyLogin";
import SubscriberLogin from "../pages/Auth/SubscriberLogin";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                <Route
                    path="/"
                    element={<LoginSelection />}
                />

                <Route
                    path="/owner-login"
                    element={<OwnerLogin />}
                />

                <Route
                    path="/delivery-login"
                    element={<DeliveryBoyLogin />}
                />

                <Route
                    path="/subscriber-login"
                    element={<SubscriberLogin />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;