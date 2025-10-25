import { Component } from "react";
import ErrorPage from "../UI/ErrorPage";

export default class ErrorBoundary extends Component {
    state = { hasError : false };

    static getDerivedStateFromError(error){
        return { hasError : true };
    }

    componentDidCatch(error, errorInfo){
        console.error('Error caught by ErrorBoundary:', error, errorInfo);
    }

    render(){
        if(this.state.hasError)
            return <ErrorPage />
        return this.props.children;
    }

}
