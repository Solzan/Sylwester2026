import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import World from "./pages/World";
import Factions from "./pages/Factions";
import FactionDetails from "./pages/FactionDetails";
import Characters from "./pages/Characters";
import CharacterDetails from "./pages/CharacterDetails";
import DestinyTest from "./pages/DestinyTest";
import Rules from "./pages/Rules";
import Preparation from "./pages/Preparation";
import ReservationSuccess from "./pages/ReservationSuccess";
import NotFound from "./pages/NotFound";
import SKP4 from "./pages/SKP4";

export default function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />

            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/swiat" element={<World />} />

                    <Route path="/grupy" element={<Factions />} />
                    <Route path="/grupy/:slug" element={<FactionDetails />} />

                    <Route path="/postacie" element={<Characters />} />
                    <Route path="/postacie/:slug" element={<CharacterDetails />} />

                    <Route path="/test-przeznaczenia" element={<DestinyTest />} />

                    <Route path="/zasady" element={<Rules />} />
                    <Route path="/przygotowanie" element={<Preparation />} />
                    <Route path="/o_nas" element={<SKP4 />} />

                    <Route
                        path="/rezerwacja/sukces"
                        element={<ReservationSuccess />}
                    />

                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
}