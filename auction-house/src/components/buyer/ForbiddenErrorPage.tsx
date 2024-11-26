import React from 'react';

const ForbiddenErrorPage: React.FC = () => {
    return (
        <div className="forbidden-error-page">
            <h1>403 - Forbidden</h1>
            <p>Sorry, you don't have permission to access this page.</p>
        </div>
    );
};

export default ForbiddenErrorPage;