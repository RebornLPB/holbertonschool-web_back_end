#!/usr/bin/env python3
"""Inserts a new document in a collection based on kwargs"""

def insert_school(mongo_collection, **kwargs):
    """Inserts the kwargs as a new document in the mongo collection."""
    query = mongo_collection.insert_one(kwargs)
    return query.inserted_id
