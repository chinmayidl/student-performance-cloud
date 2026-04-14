import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
import pickle

# Load dataset
data = pd.read_csv('D:/student-performance-cloud/dataset/student-data.csv')

# Features
X = data[['attendance','study_hours','internal_marks','assignment','previous_grade']]

# Target
y = data['final_marks']

# Split data
X_train, X_test, y_train, y_test = train_test_split(X,y,test_size=0.2)

# Model
model = RandomForestRegressor()

# Train model
model.fit(X_train,y_train)

# Save model
pickle.dump(model, open('model.pkl','wb'))

print("Model trained successfully")