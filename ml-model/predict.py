import sys
import pickle
import numpy as np
import os

current_dir = os.path.dirname(__file__)
model_path = os.path.join(current_dir, 'model.pkl')

model = pickle.load(open(model_path,'rb'))

data = [float(x) for x in sys.argv[1:]]

prediction = model.predict([data])

print(prediction[0])