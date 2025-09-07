import { Link } from "@inertiajs/react";

const Toggler = () => {
    return (
        <div className="container-fluid">
            <div className="row multipurpose-row">
                <div className="col-6 px-3 py-2">
                    <div className="toggler-btn rounded d-flex p-1">
                        <Link href="credit">
                            <button
                                className={`btn px-5 rounded text-white bg-success`}
                            >
                                Credit
                            </button>
                        </Link>
                        <Link href="/debit">
                            <button
                                className={`btn px-5 rounded ms-1 text-white bg-danger`}
                            >
                                Debit
                            </button>
                        </Link>
                    </div>
                </div>
                <div className="col-6">
                    <div className="row justify-content-end h-100 align-content-center">
                        <div className="col-6">
                            <p>Filters</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Toggler;
