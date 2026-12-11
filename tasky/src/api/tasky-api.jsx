const getAuthorizationHeader = () => {
    const storedToken = window.localStorage.getItem('token');
    const token = storedToken?.replace(/^Bearer\s+/i, '');
    return token ? `Bearer ${token}` : '';
};

export const getPlaces = async (visited) => {
    const query = visited === '' ? '' : `?visited=${visited}`;
    const response = await fetch(
        `http://localhost:8080/api/places${query}`, {
            headers: {
                'Authorization': getAuthorizationHeader()
            }
        }
    );

    if (!response.ok) {
        throw new Error(`Unable to load places (HTTP ${response.status})`);    
    }
    return response.json();
};


export const addPlace = async(data) => {
    const res = await fetch(
        `http://localhost:8080/api/places`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': getAuthorizationHeader()
            },
            body: JSON.stringify(data)
        }
    )
    const responseText = await res.text();
    if (!res.ok) {
        throw new Error(responseText || `Unable to add place (HTTP ${res.status})`);
    }

    try {
        return JSON.parse(responseText);
    } catch {
        throw new Error('The server returned an invalid response while adding the place.');
    }
};


export const deletePlace = async (id) => {
    const res = await fetch(
        `http://localhost:8080/api/places/${id}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': getAuthorizationHeader()
            }
        }
    )
    return res;
};


export const updatePlace = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/places/${data._id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': getAuthorizationHeader()
            },
            body: JSON.stringify(data)
        }
    )
        return res.json();
};




export const login = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};

export const signup = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users?action=register', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};

export const getSavedPlaces = async () => {
  const response = await fetch(
    'http://localhost:8080/api/places/list',
    {
      headers: {
        Authorization: getAuthorizationHeader()
      }
    }
  );

  if (!response.ok) {
    throw new Error(`Unable to load saved places (HTTP ${response.status})`);
  }

  return response.json();
};

export const savePlace = async (placeId) => {
  const response = await fetch(
    `http://localhost:8080/api/places/list/${placeId}`,
    {
      method: 'POST',
      headers: {
        Authorization: getAuthorizationHeader()
      }
    }
  );

  if (!response.ok) {
    throw new Error('Unable to save place');
  }
};

export const removeSavedPlace = async (placeId) => {
  const response = await fetch(
    `http://localhost:8080/api/places/list/${placeId}`,
    {
      method: 'DELETE',
      headers: {
        Authorization: getAuthorizationHeader()
      }
    }
  );

  if (!response.ok) {
    throw new Error('Unable to remove saved place');
  }
};
