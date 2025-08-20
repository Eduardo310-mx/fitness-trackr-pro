import { useAuth } from "../auth/AuthContext";
import RoutineList from "../routines/RoutineList";

export default function ActivitiesPage() {
    const { token } = useAuth();

    return (
        <>
            <h1>Routines</h1>
            <RoutineList />
            {token && <RoutineForm />}
        </>
    );
}
