import BaseError from './baseError';

export default class BadRequest extends BaseError{
  constructor(name: string, statusCode = 400, description = 'Not Found', isOperational = true){
    super(name, statusCode, isOperational, description)
  }
}