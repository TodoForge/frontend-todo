export const handleError = (error) => {
    console.error(error);

    if (error.response) {
        return error.response.data?.message || 'Something went wrong';
    }

    if (error.message) {
        return error.message;
    }

    return 'An unknown error occurred';
};
