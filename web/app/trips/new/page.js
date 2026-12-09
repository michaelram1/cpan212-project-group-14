import {requireUser} from '../../../lib/server-api';
import TripForm from '../../../components/TripForm';
export default async function NewTripPage(){await requireUser();return <><div className="page-header"><span className="eyebrow">CREATE A TRIP</span><h1>Where to next?</h1><p className="muted">Start with a destination, travel dates and a spending budget.</p></div><TripForm/></>}
