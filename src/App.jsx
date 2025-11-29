import { useState } from "react";
import CardList from "./components/CardList";
import CustomerForm from "./components/CustomerForm";

const ITEMS_PER_PAGE = 4;

function App() {
  const [customers, setCustomers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const addNewCustomer = (newCustomer) => {
    const updatedCustomers = [...customers, newCustomer];
    setCustomers(updatedCustomers);

    const lastPage = Math.ceil(updatedCustomers.length / ITEMS_PER_PAGE);
    setCurrentPage(lastPage);
  };

  const deleteCustomer = (id) => {
    const updated = customers.filter((customer) => customer.id !== id);
    setCustomers(updated);

    const lastPage = Math.max(1, Math.ceil(updated.length / ITEMS_PER_PAGE));
    if (currentPage > lastPage) {
      setCurrentPage(lastPage);
    }
  };

  const updateCustomer = (id, newName) => {
    setCustomers(
      customers.map((customer) =>
        customer.id === id ? { ...customer, customerName: newName } : customer
      )
    );
  };

  const totalPages = Math.ceil(customers.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentCustomers = customers.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const goToPage = (page) => setCurrentPage(page);

  const getPaginationRange = (current, total) => {
    const delta = 1;
    const range = [];
    const result = [];
    let last;

    for (let i = 1; i <= total; i++) {
      if (
        i === 1 ||
        i === total ||
        (i >= current - delta && i <= current + delta)
      ) {
        range.push(i);
      }
    }

    for (let i of range) {
      if (last) {
        if (i - last === 2) result.push(last + 1);
        else if (i - last > 2) result.push("...");
      }
      result.push(i);
      last = i;
    }

    return result;
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="card p-4 shadow-sm">
        <h2 className="mb-3 text-center">Customer Manage System</h2>

        <CustomerForm addNewCustomer={addNewCustomer} />
        <hr />

        {customers.length === 0 ? (
          <div className="text-center text-muted my-3">
            <i className="bi bi-emoji-frown me-2"></i>
            Customer list is empty
          </div>
        ) : (
          <>
            <CardList
              customersInfo={currentCustomers}
              deleteCustomer={deleteCustomer}
              updateCustomer={updateCustomer}
            />

            <div className="d-flex justify-content-center align-items-center mt-3">
              {/* Prev Button */}
              <button
                className="btn btn-sm btn-outline-warning mx-1"
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
              >
                <i className="bi bi-chevron-left"></i>
              </button>

              {/* Sayfa numaraları */}
              {getPaginationRange(currentPage, totalPages).map((page, i) =>
                page === "..." ? (
                  <button
                    key={i}
                    className="btn btn-sm btn-outline-warning mx-1 disabled"
                  >
                    ...
                  </button>
                ) : (
                  <button
                    key={i}
                    className={`btn btn-sm mx-1 ${
                      currentPage === page
                        ? "btn-warning"
                        : "btn-outline-warning"
                    }`}
                    onClick={() => goToPage(page)}
                  >
                    {page}
                  </button>
                )
              )}

              {/* Next Button */}
              <button
                className="btn btn-sm btn-outline-warning mx-1"
                disabled={currentPage === totalPages}
                onClick={() => goToPage(currentPage + 1)}
              >
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
