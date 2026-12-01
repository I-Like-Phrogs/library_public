import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import React, { useState } from "react";

let USER_NEXT_ID = 4;

interface GuestProps {
  id: number;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
}

function GuestItem(props: GuestProps) {

  let inA = props.name[0];
  let inB = "";

  for(let i = 0; i < props.name.length; i++) {
    if (props.name[i] == " ") {
      inB = props.name[i + 1];
    }
  }
  
  return (
    <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      {inA + inB}
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        {props.name}
                      </div>
                      <div className="small text-secondary">
                        {props.email}
                      </div>
                      <div className="small text-secondary">
                        {props.phone}
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-primary">
                        {props.ticketType}
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>
  )
}

interface GuestData {
  
}

interface FormProps {
  submitter: () => void;
  dataseter: () => void;
}

function GuestForm(props: FormProps) {

  const [id, setId] = useState();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [mail, setMail] = useState("");
  const [ticket, setTicket] = useState("");

  function handleNameChange(value: string) {
    setName(value);
  }

  return(
    <form onSubmit={props.submitter}>

      <div className="mb-3">
        <label className="form-label">
          Imię i nazwisko
        </label>
        <input
        type="text"
        className="form-control is-invalid"
        placeholder="Jan Kowalski"
        id="name"
        onChange={}
        />
        <div className="invalid-feedback">
          Podaj poprawne imię i nazwisko.
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Adres e-mail
        </label>
        <input
        type="email"
        className="form-control is-invalid"
        placeholder="jan.kowalski@mail.com"
        id="email"
        />
        <div className="invalid-feedback">
          Podaj poprawny email.
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Numer Telefonu
        </label>
        <input
        type="tel"
        className="form-control is-invalid"
        placeholder="+48 111222333"
        id="phoneNo"
        />
        <div className="invalid-feedback">
          Podaj poprawny numer telefonu.
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Rodzaj biletu
        </label>
        <select id="ticketType">
          <option>Standard</option>
          <option>Student</option>
          <option>VIP</option>
          <option>Premium</option>
          <option>Speaker</option>
        </select>
        <div className="invalid-feedback">
          Podaj poprawny rodzaj biletu.
        </div>
      </div>
                {/* TODO: Registration form */}

      <button
        type="submit"
        className="btn btn-primary w-100"
      >
        Dodaj uczestnika
      </button>

    </form>
  )
}

function App() {

  const [userData, setUserData] = useState([
    {
      id: 1,
      name: "Anna Kowalska",
      email: "anna@example.com",
      phone: "+48501123456",
      ticketType: "standard",
    },
    {
      id: 2,
      name: "Jan Nowak",
      email: "jan@example.com",
      phone: "+48602123456",
      ticketType: "vip",
    },
    {
      id: 3,
      name: "Maria Wiśniewska",
      email: "maria@example.com",
      phone: "+48603123456",
      ticketType: "student",
    },
  ]);

    const [formData, setFormData] = useState([
    {
      id: USER_NEXT_ID,
      name: "",
      email: "",
      phone: "",
      ticketType: "",
    },
  ]);
  function handleSubmit() {
    
  }

  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                3 <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                7
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>

              <GuestForm submitter={handleSubmit} dataseter={setFormData}/>

            </section>
          </div>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  3 uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">

                {userData.map((user) => (
                  <GuestItem
                    key={user.id}
                    id={user.id}
                    name={user.name}
                    email={user.email}
                    phone={user.phone}
                    ticketType={user.ticketType}
                  />
                ))}

              </div>


              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
