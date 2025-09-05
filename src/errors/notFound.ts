import BaseError from './baseError';

export default class NotFound extends BaseError{
  constructor(name: string, statusCode = 404, description = 'Not Found', isOperational = true){
    super(name, statusCode, isOperational, description)
  }
}