function createResult(data, error) {
    if (data)
        return createSuccessResult(data)
    else
        return createErrorResult(error)
}

function createSuccessResult(data) {
    return {
        status: 'Succes',
        data
    }
}

function createErrorResult(error) {
    return {
        status: 'Error',
        error
    }
}

module.exports = { createErrorResult, createSuccessResult, createResult }
