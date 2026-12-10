/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 28.0, "minX": 0.0, "maxY": 1261.0, "series": [{"data": [[0.0, 28.0], [0.1, 41.0], [0.2, 55.0], [0.3, 64.0], [0.4, 74.0], [0.5, 82.0], [0.6, 89.0], [0.7, 98.0], [0.8, 104.0], [0.9, 109.0], [1.0, 116.0], [1.1, 123.0], [1.2, 129.0], [1.3, 135.0], [1.4, 140.0], [1.5, 147.0], [1.6, 153.0], [1.7, 156.0], [1.8, 162.0], [1.9, 165.0], [2.0, 167.0], [2.1, 171.0], [2.2, 175.0], [2.3, 176.0], [2.4, 177.0], [2.5, 179.0], [2.6, 181.0], [2.7, 181.0], [2.8, 183.0], [2.9, 184.0], [3.0, 184.0], [3.1, 185.0], [3.2, 186.0], [3.3, 186.0], [3.4, 187.0], [3.5, 187.0], [3.6, 188.0], [3.7, 189.0], [3.8, 189.0], [3.9, 190.0], [4.0, 190.0], [4.1, 191.0], [4.2, 191.0], [4.3, 192.0], [4.4, 192.0], [4.5, 193.0], [4.6, 193.0], [4.7, 194.0], [4.8, 194.0], [4.9, 195.0], [5.0, 195.0], [5.1, 196.0], [5.2, 196.0], [5.3, 196.0], [5.4, 196.0], [5.5, 197.0], [5.6, 197.0], [5.7, 197.0], [5.8, 198.0], [5.9, 198.0], [6.0, 199.0], [6.1, 199.0], [6.2, 199.0], [6.3, 200.0], [6.4, 200.0], [6.5, 200.0], [6.6, 200.0], [6.7, 201.0], [6.8, 201.0], [6.9, 201.0], [7.0, 201.0], [7.1, 202.0], [7.2, 202.0], [7.3, 202.0], [7.4, 202.0], [7.5, 203.0], [7.6, 203.0], [7.7, 204.0], [7.8, 204.0], [7.9, 204.0], [8.0, 204.0], [8.1, 205.0], [8.2, 205.0], [8.3, 205.0], [8.4, 205.0], [8.5, 205.0], [8.6, 206.0], [8.7, 206.0], [8.8, 206.0], [8.9, 206.0], [9.0, 206.0], [9.1, 207.0], [9.2, 207.0], [9.3, 207.0], [9.4, 207.0], [9.5, 207.0], [9.6, 208.0], [9.7, 208.0], [9.8, 208.0], [9.9, 208.0], [10.0, 209.0], [10.1, 209.0], [10.2, 209.0], [10.3, 209.0], [10.4, 209.0], [10.5, 210.0], [10.6, 210.0], [10.7, 210.0], [10.8, 210.0], [10.9, 211.0], [11.0, 211.0], [11.1, 211.0], [11.2, 211.0], [11.3, 212.0], [11.4, 212.0], [11.5, 212.0], [11.6, 212.0], [11.7, 213.0], [11.8, 213.0], [11.9, 213.0], [12.0, 214.0], [12.1, 214.0], [12.2, 214.0], [12.3, 214.0], [12.4, 214.0], [12.5, 215.0], [12.6, 215.0], [12.7, 215.0], [12.8, 215.0], [12.9, 216.0], [13.0, 216.0], [13.1, 216.0], [13.2, 216.0], [13.3, 216.0], [13.4, 216.0], [13.5, 217.0], [13.6, 217.0], [13.7, 217.0], [13.8, 217.0], [13.9, 217.0], [14.0, 217.0], [14.1, 218.0], [14.2, 218.0], [14.3, 218.0], [14.4, 218.0], [14.5, 218.0], [14.6, 219.0], [14.7, 219.0], [14.8, 219.0], [14.9, 219.0], [15.0, 219.0], [15.1, 219.0], [15.2, 220.0], [15.3, 220.0], [15.4, 220.0], [15.5, 220.0], [15.6, 220.0], [15.7, 220.0], [15.8, 221.0], [15.9, 221.0], [16.0, 221.0], [16.1, 221.0], [16.2, 221.0], [16.3, 222.0], [16.4, 222.0], [16.5, 222.0], [16.6, 222.0], [16.7, 222.0], [16.8, 222.0], [16.9, 222.0], [17.0, 223.0], [17.1, 223.0], [17.2, 223.0], [17.3, 223.0], [17.4, 223.0], [17.5, 223.0], [17.6, 223.0], [17.7, 224.0], [17.8, 224.0], [17.9, 224.0], [18.0, 224.0], [18.1, 224.0], [18.2, 225.0], [18.3, 225.0], [18.4, 225.0], [18.5, 225.0], [18.6, 225.0], [18.7, 225.0], [18.8, 226.0], [18.9, 226.0], [19.0, 226.0], [19.1, 226.0], [19.2, 226.0], [19.3, 226.0], [19.4, 227.0], [19.5, 227.0], [19.6, 227.0], [19.7, 227.0], [19.8, 227.0], [19.9, 227.0], [20.0, 227.0], [20.1, 228.0], [20.2, 228.0], [20.3, 228.0], [20.4, 228.0], [20.5, 228.0], [20.6, 228.0], [20.7, 229.0], [20.8, 229.0], [20.9, 229.0], [21.0, 229.0], [21.1, 229.0], [21.2, 229.0], [21.3, 230.0], [21.4, 230.0], [21.5, 230.0], [21.6, 230.0], [21.7, 230.0], [21.8, 231.0], [21.9, 231.0], [22.0, 231.0], [22.1, 231.0], [22.2, 231.0], [22.3, 231.0], [22.4, 232.0], [22.5, 232.0], [22.6, 232.0], [22.7, 232.0], [22.8, 232.0], [22.9, 233.0], [23.0, 233.0], [23.1, 233.0], [23.2, 233.0], [23.3, 233.0], [23.4, 234.0], [23.5, 234.0], [23.6, 234.0], [23.7, 234.0], [23.8, 234.0], [23.9, 235.0], [24.0, 235.0], [24.1, 235.0], [24.2, 235.0], [24.3, 235.0], [24.4, 236.0], [24.5, 236.0], [24.6, 236.0], [24.7, 236.0], [24.8, 236.0], [24.9, 237.0], [25.0, 237.0], [25.1, 237.0], [25.2, 237.0], [25.3, 238.0], [25.4, 238.0], [25.5, 238.0], [25.6, 238.0], [25.7, 239.0], [25.8, 239.0], [25.9, 239.0], [26.0, 239.0], [26.1, 239.0], [26.2, 240.0], [26.3, 240.0], [26.4, 240.0], [26.5, 240.0], [26.6, 240.0], [26.7, 241.0], [26.8, 241.0], [26.9, 241.0], [27.0, 241.0], [27.1, 241.0], [27.2, 242.0], [27.3, 242.0], [27.4, 242.0], [27.5, 242.0], [27.6, 243.0], [27.7, 243.0], [27.8, 243.0], [27.9, 243.0], [28.0, 243.0], [28.1, 244.0], [28.2, 244.0], [28.3, 244.0], [28.4, 244.0], [28.5, 244.0], [28.6, 245.0], [28.7, 245.0], [28.8, 245.0], [28.9, 245.0], [29.0, 245.0], [29.1, 246.0], [29.2, 246.0], [29.3, 246.0], [29.4, 246.0], [29.5, 247.0], [29.6, 247.0], [29.7, 247.0], [29.8, 247.0], [29.9, 248.0], [30.0, 248.0], [30.1, 248.0], [30.2, 248.0], [30.3, 249.0], [30.4, 249.0], [30.5, 249.0], [30.6, 249.0], [30.7, 250.0], [30.8, 250.0], [30.9, 250.0], [31.0, 251.0], [31.1, 251.0], [31.2, 251.0], [31.3, 252.0], [31.4, 252.0], [31.5, 252.0], [31.6, 252.0], [31.7, 253.0], [31.8, 253.0], [31.9, 253.0], [32.0, 254.0], [32.1, 254.0], [32.2, 254.0], [32.3, 254.0], [32.4, 255.0], [32.5, 255.0], [32.6, 255.0], [32.7, 255.0], [32.8, 256.0], [32.9, 256.0], [33.0, 256.0], [33.1, 257.0], [33.2, 257.0], [33.3, 257.0], [33.4, 257.0], [33.5, 258.0], [33.6, 258.0], [33.7, 258.0], [33.8, 259.0], [33.9, 259.0], [34.0, 259.0], [34.1, 259.0], [34.2, 260.0], [34.3, 260.0], [34.4, 260.0], [34.5, 261.0], [34.6, 261.0], [34.7, 261.0], [34.8, 261.0], [34.9, 262.0], [35.0, 262.0], [35.1, 262.0], [35.2, 263.0], [35.3, 263.0], [35.4, 263.0], [35.5, 263.0], [35.6, 263.0], [35.7, 264.0], [35.8, 264.0], [35.9, 264.0], [36.0, 264.0], [36.1, 265.0], [36.2, 265.0], [36.3, 265.0], [36.4, 265.0], [36.5, 265.0], [36.6, 266.0], [36.7, 266.0], [36.8, 266.0], [36.9, 266.0], [37.0, 267.0], [37.1, 267.0], [37.2, 267.0], [37.3, 267.0], [37.4, 268.0], [37.5, 268.0], [37.6, 268.0], [37.7, 268.0], [37.8, 268.0], [37.9, 269.0], [38.0, 269.0], [38.1, 269.0], [38.2, 269.0], [38.3, 269.0], [38.4, 270.0], [38.5, 270.0], [38.6, 270.0], [38.7, 271.0], [38.8, 271.0], [38.9, 271.0], [39.0, 271.0], [39.1, 271.0], [39.2, 272.0], [39.3, 272.0], [39.4, 272.0], [39.5, 272.0], [39.6, 273.0], [39.7, 273.0], [39.8, 273.0], [39.9, 273.0], [40.0, 273.0], [40.1, 274.0], [40.2, 274.0], [40.3, 274.0], [40.4, 274.0], [40.5, 275.0], [40.6, 275.0], [40.7, 275.0], [40.8, 275.0], [40.9, 276.0], [41.0, 276.0], [41.1, 276.0], [41.2, 277.0], [41.3, 277.0], [41.4, 277.0], [41.5, 277.0], [41.6, 278.0], [41.7, 278.0], [41.8, 278.0], [41.9, 278.0], [42.0, 279.0], [42.1, 279.0], [42.2, 279.0], [42.3, 280.0], [42.4, 280.0], [42.5, 280.0], [42.6, 281.0], [42.7, 281.0], [42.8, 281.0], [42.9, 281.0], [43.0, 282.0], [43.1, 282.0], [43.2, 282.0], [43.3, 283.0], [43.4, 283.0], [43.5, 283.0], [43.6, 283.0], [43.7, 283.0], [43.8, 284.0], [43.9, 284.0], [44.0, 284.0], [44.1, 285.0], [44.2, 285.0], [44.3, 286.0], [44.4, 286.0], [44.5, 286.0], [44.6, 286.0], [44.7, 287.0], [44.8, 287.0], [44.9, 288.0], [45.0, 288.0], [45.1, 288.0], [45.2, 289.0], [45.3, 289.0], [45.4, 289.0], [45.5, 289.0], [45.6, 290.0], [45.7, 290.0], [45.8, 290.0], [45.9, 291.0], [46.0, 291.0], [46.1, 292.0], [46.2, 292.0], [46.3, 292.0], [46.4, 293.0], [46.5, 293.0], [46.6, 293.0], [46.7, 294.0], [46.8, 294.0], [46.9, 294.0], [47.0, 295.0], [47.1, 295.0], [47.2, 296.0], [47.3, 296.0], [47.4, 296.0], [47.5, 297.0], [47.6, 297.0], [47.7, 297.0], [47.8, 298.0], [47.9, 298.0], [48.0, 298.0], [48.1, 299.0], [48.2, 299.0], [48.3, 299.0], [48.4, 300.0], [48.5, 300.0], [48.6, 300.0], [48.7, 300.0], [48.8, 301.0], [48.9, 301.0], [49.0, 301.0], [49.1, 302.0], [49.2, 302.0], [49.3, 302.0], [49.4, 303.0], [49.5, 303.0], [49.6, 303.0], [49.7, 304.0], [49.8, 304.0], [49.9, 305.0], [50.0, 305.0], [50.1, 305.0], [50.2, 306.0], [50.3, 306.0], [50.4, 306.0], [50.5, 307.0], [50.6, 307.0], [50.7, 307.0], [50.8, 308.0], [50.9, 308.0], [51.0, 309.0], [51.1, 309.0], [51.2, 309.0], [51.3, 310.0], [51.4, 310.0], [51.5, 310.0], [51.6, 311.0], [51.7, 311.0], [51.8, 312.0], [51.9, 312.0], [52.0, 313.0], [52.1, 313.0], [52.2, 313.0], [52.3, 314.0], [52.4, 314.0], [52.5, 315.0], [52.6, 315.0], [52.7, 316.0], [52.8, 316.0], [52.9, 317.0], [53.0, 317.0], [53.1, 317.0], [53.2, 318.0], [53.3, 318.0], [53.4, 318.0], [53.5, 319.0], [53.6, 320.0], [53.7, 320.0], [53.8, 321.0], [53.9, 321.0], [54.0, 322.0], [54.1, 322.0], [54.2, 322.0], [54.3, 323.0], [54.4, 323.0], [54.5, 324.0], [54.6, 324.0], [54.7, 325.0], [54.8, 325.0], [54.9, 325.0], [55.0, 326.0], [55.1, 326.0], [55.2, 327.0], [55.3, 327.0], [55.4, 327.0], [55.5, 328.0], [55.6, 328.0], [55.7, 329.0], [55.8, 329.0], [55.9, 329.0], [56.0, 330.0], [56.1, 330.0], [56.2, 331.0], [56.3, 331.0], [56.4, 332.0], [56.5, 332.0], [56.6, 333.0], [56.7, 333.0], [56.8, 333.0], [56.9, 334.0], [57.0, 334.0], [57.1, 335.0], [57.2, 335.0], [57.3, 335.0], [57.4, 336.0], [57.5, 336.0], [57.6, 337.0], [57.7, 337.0], [57.8, 338.0], [57.9, 338.0], [58.0, 339.0], [58.1, 339.0], [58.2, 340.0], [58.3, 340.0], [58.4, 341.0], [58.5, 341.0], [58.6, 342.0], [58.7, 342.0], [58.8, 343.0], [58.9, 343.0], [59.0, 343.0], [59.1, 344.0], [59.2, 345.0], [59.3, 345.0], [59.4, 345.0], [59.5, 346.0], [59.6, 346.0], [59.7, 347.0], [59.8, 347.0], [59.9, 347.0], [60.0, 348.0], [60.1, 348.0], [60.2, 349.0], [60.3, 349.0], [60.4, 350.0], [60.5, 350.0], [60.6, 350.0], [60.7, 351.0], [60.8, 351.0], [60.9, 351.0], [61.0, 352.0], [61.1, 352.0], [61.2, 353.0], [61.3, 353.0], [61.4, 354.0], [61.5, 354.0], [61.6, 355.0], [61.7, 355.0], [61.8, 355.0], [61.9, 356.0], [62.0, 356.0], [62.1, 356.0], [62.2, 357.0], [62.3, 357.0], [62.4, 358.0], [62.5, 358.0], [62.6, 359.0], [62.7, 359.0], [62.8, 359.0], [62.9, 360.0], [63.0, 360.0], [63.1, 360.0], [63.2, 361.0], [63.3, 361.0], [63.4, 362.0], [63.5, 362.0], [63.6, 362.0], [63.7, 363.0], [63.8, 363.0], [63.9, 363.0], [64.0, 364.0], [64.1, 364.0], [64.2, 365.0], [64.3, 365.0], [64.4, 366.0], [64.5, 366.0], [64.6, 367.0], [64.7, 367.0], [64.8, 368.0], [64.9, 368.0], [65.0, 369.0], [65.1, 369.0], [65.2, 370.0], [65.3, 370.0], [65.4, 371.0], [65.5, 371.0], [65.6, 372.0], [65.7, 372.0], [65.8, 372.0], [65.9, 373.0], [66.0, 373.0], [66.1, 374.0], [66.2, 374.0], [66.3, 375.0], [66.4, 375.0], [66.5, 375.0], [66.6, 376.0], [66.7, 376.0], [66.8, 377.0], [66.9, 377.0], [67.0, 378.0], [67.1, 378.0], [67.2, 378.0], [67.3, 379.0], [67.4, 379.0], [67.5, 380.0], [67.6, 380.0], [67.7, 380.0], [67.8, 381.0], [67.9, 381.0], [68.0, 382.0], [68.1, 382.0], [68.2, 383.0], [68.3, 383.0], [68.4, 384.0], [68.5, 384.0], [68.6, 385.0], [68.7, 385.0], [68.8, 386.0], [68.9, 386.0], [69.0, 387.0], [69.1, 387.0], [69.2, 388.0], [69.3, 388.0], [69.4, 389.0], [69.5, 390.0], [69.6, 390.0], [69.7, 391.0], [69.8, 391.0], [69.9, 392.0], [70.0, 393.0], [70.1, 393.0], [70.2, 393.0], [70.3, 394.0], [70.4, 395.0], [70.5, 395.0], [70.6, 396.0], [70.7, 396.0], [70.8, 397.0], [70.9, 398.0], [71.0, 398.0], [71.1, 399.0], [71.2, 399.0], [71.3, 400.0], [71.4, 401.0], [71.5, 402.0], [71.6, 402.0], [71.7, 403.0], [71.8, 403.0], [71.9, 404.0], [72.0, 404.0], [72.1, 405.0], [72.2, 406.0], [72.3, 406.0], [72.4, 407.0], [72.5, 408.0], [72.6, 408.0], [72.7, 409.0], [72.8, 409.0], [72.9, 410.0], [73.0, 411.0], [73.1, 411.0], [73.2, 412.0], [73.3, 413.0], [73.4, 413.0], [73.5, 414.0], [73.6, 415.0], [73.7, 415.0], [73.8, 416.0], [73.9, 417.0], [74.0, 417.0], [74.1, 418.0], [74.2, 419.0], [74.3, 419.0], [74.4, 420.0], [74.5, 421.0], [74.6, 422.0], [74.7, 422.0], [74.8, 423.0], [74.9, 423.0], [75.0, 425.0], [75.1, 425.0], [75.2, 426.0], [75.3, 427.0], [75.4, 428.0], [75.5, 428.0], [75.6, 429.0], [75.7, 430.0], [75.8, 431.0], [75.9, 432.0], [76.0, 433.0], [76.1, 434.0], [76.2, 434.0], [76.3, 435.0], [76.4, 436.0], [76.5, 436.0], [76.6, 437.0], [76.7, 438.0], [76.8, 439.0], [76.9, 440.0], [77.0, 440.0], [77.1, 441.0], [77.2, 441.0], [77.3, 442.0], [77.4, 443.0], [77.5, 444.0], [77.6, 444.0], [77.7, 445.0], [77.8, 445.0], [77.9, 446.0], [78.0, 447.0], [78.1, 447.0], [78.2, 448.0], [78.3, 449.0], [78.4, 449.0], [78.5, 450.0], [78.6, 452.0], [78.7, 453.0], [78.8, 454.0], [78.9, 454.0], [79.0, 455.0], [79.1, 456.0], [79.2, 457.0], [79.3, 458.0], [79.4, 459.0], [79.5, 460.0], [79.6, 461.0], [79.7, 462.0], [79.8, 463.0], [79.9, 464.0], [80.0, 465.0], [80.1, 466.0], [80.2, 467.0], [80.3, 467.0], [80.4, 468.0], [80.5, 469.0], [80.6, 469.0], [80.7, 470.0], [80.8, 471.0], [80.9, 472.0], [81.0, 473.0], [81.1, 474.0], [81.2, 475.0], [81.3, 476.0], [81.4, 477.0], [81.5, 478.0], [81.6, 479.0], [81.7, 480.0], [81.8, 480.0], [81.9, 482.0], [82.0, 483.0], [82.1, 483.0], [82.2, 484.0], [82.3, 485.0], [82.4, 487.0], [82.5, 488.0], [82.6, 488.0], [82.7, 489.0], [82.8, 490.0], [82.9, 490.0], [83.0, 491.0], [83.1, 492.0], [83.2, 492.0], [83.3, 493.0], [83.4, 494.0], [83.5, 495.0], [83.6, 496.0], [83.7, 497.0], [83.8, 498.0], [83.9, 499.0], [84.0, 501.0], [84.1, 502.0], [84.2, 503.0], [84.3, 504.0], [84.4, 505.0], [84.5, 505.0], [84.6, 506.0], [84.7, 507.0], [84.8, 508.0], [84.9, 508.0], [85.0, 509.0], [85.1, 510.0], [85.2, 510.0], [85.3, 512.0], [85.4, 513.0], [85.5, 513.0], [85.6, 514.0], [85.7, 515.0], [85.8, 516.0], [85.9, 517.0], [86.0, 518.0], [86.1, 518.0], [86.2, 519.0], [86.3, 520.0], [86.4, 521.0], [86.5, 522.0], [86.6, 524.0], [86.7, 525.0], [86.8, 525.0], [86.9, 526.0], [87.0, 527.0], [87.1, 528.0], [87.2, 529.0], [87.3, 531.0], [87.4, 532.0], [87.5, 533.0], [87.6, 535.0], [87.7, 536.0], [87.8, 537.0], [87.9, 538.0], [88.0, 539.0], [88.1, 541.0], [88.2, 542.0], [88.3, 543.0], [88.4, 544.0], [88.5, 545.0], [88.6, 547.0], [88.7, 548.0], [88.8, 549.0], [88.9, 549.0], [89.0, 551.0], [89.1, 551.0], [89.2, 552.0], [89.3, 554.0], [89.4, 555.0], [89.5, 556.0], [89.6, 557.0], [89.7, 558.0], [89.8, 559.0], [89.9, 560.0], [90.0, 560.0], [90.1, 561.0], [90.2, 562.0], [90.3, 563.0], [90.4, 564.0], [90.5, 565.0], [90.6, 566.0], [90.7, 566.0], [90.8, 568.0], [90.9, 569.0], [91.0, 570.0], [91.1, 571.0], [91.2, 572.0], [91.3, 573.0], [91.4, 574.0], [91.5, 575.0], [91.6, 575.0], [91.7, 576.0], [91.8, 576.0], [91.9, 577.0], [92.0, 578.0], [92.1, 579.0], [92.2, 579.0], [92.3, 580.0], [92.4, 581.0], [92.5, 582.0], [92.6, 583.0], [92.7, 584.0], [92.8, 585.0], [92.9, 587.0], [93.0, 588.0], [93.1, 589.0], [93.2, 590.0], [93.3, 591.0], [93.4, 592.0], [93.5, 594.0], [93.6, 594.0], [93.7, 595.0], [93.8, 596.0], [93.9, 597.0], [94.0, 598.0], [94.1, 600.0], [94.2, 601.0], [94.3, 603.0], [94.4, 603.0], [94.5, 605.0], [94.6, 606.0], [94.7, 608.0], [94.8, 609.0], [94.9, 610.0], [95.0, 612.0], [95.1, 613.0], [95.2, 614.0], [95.3, 616.0], [95.4, 617.0], [95.5, 618.0], [95.6, 622.0], [95.7, 623.0], [95.8, 626.0], [95.9, 628.0], [96.0, 629.0], [96.1, 631.0], [96.2, 632.0], [96.3, 634.0], [96.4, 635.0], [96.5, 636.0], [96.6, 637.0], [96.7, 638.0], [96.8, 640.0], [96.9, 641.0], [97.0, 643.0], [97.1, 644.0], [97.2, 647.0], [97.3, 650.0], [97.4, 651.0], [97.5, 653.0], [97.6, 655.0], [97.7, 657.0], [97.8, 659.0], [97.9, 661.0], [98.0, 662.0], [98.1, 664.0], [98.2, 666.0], [98.3, 668.0], [98.4, 669.0], [98.5, 671.0], [98.6, 673.0], [98.7, 676.0], [98.8, 682.0], [98.9, 691.0], [99.0, 695.0], [99.1, 699.0], [99.2, 705.0], [99.3, 721.0], [99.4, 730.0], [99.5, 738.0], [99.6, 745.0], [99.7, 751.0], [99.8, 779.0], [99.9, 816.0], [100.0, 1261.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 7025.0, "series": [{"data": [[0.0, 121.0], [600.0, 845.0], [700.0, 117.0], [200.0, 7025.0], [800.0, 22.0], [900.0, 3.0], [1000.0, 1.0], [1100.0, 1.0], [300.0, 3813.0], [1200.0, 1.0], [400.0, 2128.0], [100.0, 930.0], [500.0, 1691.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1200.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 2672.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 14026.0, "series": [{"data": [[0.0, 14026.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2672.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 28.005353319057832, "minX": 1.79685384E12, "maxY": 49.99765807962511, "series": [{"data": [[1.79685396E12, 49.85058182718494], [1.7968539E12, 49.99765807962511], [1.79685384E12, 28.005353319057832]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685396E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 46.53333333333333, "minX": 1.0, "maxY": 603.8666666666667, "series": [{"data": [[32.0, 190.9], [33.0, 204.09375], [2.0, 239.0], [34.0, 210.060606060606], [35.0, 196.6111111111111], [36.0, 243.3478260869565], [37.0, 292.3225806451613], [38.0, 228.94117647058823], [39.0, 197.94736842105263], [40.0, 228.7222222222222], [41.0, 227.70833333333331], [42.0, 369.6666666666666], [43.0, 477.7692307692307], [44.0, 589.8749999999999], [45.0, 603.8666666666667], [46.0, 539.3888888888889], [47.0, 541.3529411764707], [48.0, 588.3333333333333], [49.0, 598.8333333333333], [50.0, 351.29783439490643], [7.0, 396.0], [8.0, 235.5], [9.0, 46.53333333333333], [10.0, 121.46666666666667], [11.0, 157.52941176470588], [12.0, 139.52941176470588], [13.0, 111.58620689655174], [14.0, 108.60714285714286], [15.0, 81.06249999999999], [16.0, 203.2], [1.0, 256.0], [17.0, 313.66666666666674], [18.0, 218.34782608695653], [19.0, 129.07142857142856], [20.0, 182.8095238095238], [21.0, 203.3703703703704], [22.0, 154.2413793103448], [23.0, 207.65], [24.0, 271.45454545454544], [25.0, 226.09677419354836], [26.0, 178.2058823529412], [27.0, 152.89285714285714], [28.0, 215.25806451612905], [29.0, 196.16666666666666], [30.0, 330.35], [31.0, 235.7142857142857]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.69637082285323, 344.1844532279312]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 2770.866666666667, "minX": 1.79685384E12, "maxY": 37264.95, "series": [{"data": [[1.79685396E12, 37264.95], [1.7968539E12, 35455.916666666664], [1.79685384E12, 4308.7]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685396E12, 23964.733333333334], [1.7968539E12, 22801.8], [1.79685384E12, 2770.866666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685396E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 226.02141327623133, "minX": 1.79685384E12, "maxY": 389.80679156908815, "series": [{"data": [[1.79685396E12, 314.438351076998], [1.7968539E12, 389.80679156908815], [1.79685384E12, 226.02141327623133]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685396E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 225.97858672376867, "minX": 1.79685384E12, "maxY": 389.7901379130889, "series": [{"data": [[1.79685396E12, 314.4330279772236], [1.7968539E12, 389.7901379130889], [1.79685384E12, 225.97858672376867]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685396E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.1252785342906655, "minX": 1.79685384E12, "maxY": 10.003211991434686, "series": [{"data": [[1.79685396E12, 0.1252785342906655], [1.7968539E12, 1.5447567004944038], [1.79685384E12, 10.003211991434686]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685396E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 28.0, "minX": 1.79685384E12, "maxY": 1261.0, "series": [{"data": [[1.79685396E12, 679.0], [1.7968539E12, 1177.0], [1.79685384E12, 1261.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685396E12, 492.0], [1.7968539E12, 608.0], [1.79685384E12, 439.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685396E12, 619.8400000000001], [1.7968539E12, 740.0], [1.79685384E12, 641.65]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685396E12, 544.0], [1.7968539E12, 655.0], [1.79685384E12, 569.25]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685396E12, 154.0], [1.7968539E12, 189.0], [1.79685384E12, 28.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685396E12, 277.0], [1.7968539E12, 351.0], [1.79685384E12, 197.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685396E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 95.0, "minX": 8.0, "maxY": 764.0, "series": [{"data": [[8.0, 491.5], [65.0, 764.0], [74.0, 576.5], [75.0, 602.0], [73.0, 635.0], [78.0, 655.5], [79.0, 624.0], [83.0, 578.0], [84.0, 531.5], [86.0, 598.0], [89.0, 565.0], [90.0, 531.0], [88.0, 611.0], [93.0, 471.0], [94.0, 514.5], [92.0, 548.0], [99.0, 95.0], [96.0, 485.0], [100.0, 273.5], [101.0, 570.5], [103.0, 428.0], [104.0, 607.5], [107.0, 468.5], [105.0, 444.0], [111.0, 564.0], [108.0, 469.0], [110.0, 492.0], [114.0, 429.0], [119.0, 335.0], [118.0, 443.5], [121.0, 317.0], [125.0, 219.0], [124.0, 371.0], [129.0, 199.0], [135.0, 378.5], [133.0, 398.0], [134.0, 301.0], [132.0, 396.0], [131.0, 353.0], [140.0, 274.0], [137.0, 338.5], [141.0, 373.0], [138.0, 350.5], [142.0, 325.5], [151.0, 205.0], [150.0, 301.0], [148.0, 314.5], [145.0, 302.0], [147.0, 372.0], [159.0, 350.0], [152.0, 381.5], [160.0, 268.0], [162.0, 268.0], [165.0, 292.0], [166.0, 313.5], [174.0, 268.0], [175.0, 273.0], [172.0, 267.5], [169.0, 255.0], [171.0, 299.0], [170.0, 326.5], [177.0, 270.5], [182.0, 238.0], [181.0, 231.0], [183.0, 248.0], [178.0, 245.0], [187.0, 244.0], [188.0, 269.5], [189.0, 262.5], [185.0, 247.0], [192.0, 254.0], [197.0, 237.0], [198.0, 221.5], [208.0, 216.5], [211.0, 223.0], [209.0, 223.0], [229.0, 204.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 229.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 95.0, "minX": 8.0, "maxY": 764.0, "series": [{"data": [[8.0, 491.5], [65.0, 764.0], [74.0, 576.5], [75.0, 602.0], [73.0, 635.0], [78.0, 655.5], [79.0, 623.0], [83.0, 578.0], [84.0, 531.5], [86.0, 598.0], [89.0, 565.0], [90.0, 531.0], [88.0, 611.0], [93.0, 471.0], [94.0, 514.5], [92.0, 548.0], [99.0, 95.0], [96.0, 485.0], [100.0, 273.5], [101.0, 570.5], [103.0, 428.0], [104.0, 607.5], [107.0, 468.5], [105.0, 444.0], [111.0, 564.0], [108.0, 469.0], [110.0, 492.0], [114.0, 429.0], [119.0, 335.0], [118.0, 443.5], [121.0, 317.0], [125.0, 219.0], [124.0, 371.0], [129.0, 199.0], [135.0, 378.5], [133.0, 398.0], [134.0, 301.0], [132.0, 396.0], [131.0, 353.0], [140.0, 274.0], [137.0, 338.5], [141.0, 373.0], [138.0, 350.5], [142.0, 325.5], [151.0, 205.0], [150.0, 301.0], [148.0, 314.5], [145.0, 302.0], [147.0, 372.0], [159.0, 350.0], [152.0, 381.5], [160.0, 268.0], [162.0, 268.0], [165.0, 292.0], [166.0, 313.5], [174.0, 268.0], [175.0, 273.0], [172.0, 267.5], [169.0, 255.0], [171.0, 299.0], [170.0, 326.5], [177.0, 270.5], [182.0, 238.0], [181.0, 231.0], [183.0, 248.0], [178.0, 245.0], [187.0, 244.0], [188.0, 269.5], [189.0, 262.5], [185.0, 247.0], [192.0, 254.0], [197.0, 237.0], [198.0, 221.5], [208.0, 216.5], [211.0, 223.0], [209.0, 223.0], [229.0, 204.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 229.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 16.366666666666667, "minX": 1.79685384E12, "maxY": 133.8, "series": [{"data": [[1.79685396E12, 133.8], [1.7968539E12, 128.13333333333333], [1.79685384E12, 16.366666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685396E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 15.566666666666666, "minX": 1.79685384E12, "maxY": 134.63333333333333, "series": [{"data": [[1.79685396E12, 134.63333333333333], [1.7968539E12, 128.1], [1.79685384E12, 15.566666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685396E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 15.566666666666666, "minX": 1.79685384E12, "maxY": 134.63333333333333, "series": [{"data": [[1.79685396E12, 134.63333333333333], [1.7968539E12, 128.1], [1.79685384E12, 15.566666666666666]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685396E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 15.566666666666666, "minX": 1.79685384E12, "maxY": 134.63333333333333, "series": [{"data": [[1.79685396E12, 134.63333333333333], [1.7968539E12, 128.1], [1.79685384E12, 15.566666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685396E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

