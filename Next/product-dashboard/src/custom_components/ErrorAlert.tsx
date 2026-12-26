type ErrorAlertProps = {
    message: string
}

export default function ErrorAlert({ message }: ErrorAlertProps) {
    return (
        <div role="alert" className="my-4 rounded-md border border-red-300 bg-red-50 px-4 py-3 font-semibold text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
            {message}
        </div>
    )
}
