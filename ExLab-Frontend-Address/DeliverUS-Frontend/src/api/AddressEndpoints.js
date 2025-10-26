import { get, post, patch, destroy } from './helpers/ApiRequestsHelper'

function getAddresses (data) {
  //TODO
  return get('shippingaddresses')
}


function addAddress (data) {
  //TODO
  return post('/shippingaddresses/', data)
}

function setDefault (id) {
  //TODO
  return patch(`/shippingaddresses/${id}/default`)
}

function deleteAddress (id) {
  return destroy(`/shippingaddresses/${id}`)
}

export { getAddresses, addAddress, setDefault, deleteAddress }
