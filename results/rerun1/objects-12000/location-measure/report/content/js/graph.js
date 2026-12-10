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
        data: {"result": {"minY": 29.0, "minX": 0.0, "maxY": 1141.0, "series": [{"data": [[0.0, 29.0], [0.1, 55.0], [0.2, 66.0], [0.3, 76.0], [0.4, 86.0], [0.5, 94.0], [0.6, 101.0], [0.7, 105.0], [0.8, 110.0], [0.9, 114.0], [1.0, 120.0], [1.1, 124.0], [1.2, 128.0], [1.3, 132.0], [1.4, 140.0], [1.5, 145.0], [1.6, 153.0], [1.7, 158.0], [1.8, 166.0], [1.9, 170.0], [2.0, 173.0], [2.1, 177.0], [2.2, 179.0], [2.3, 182.0], [2.4, 183.0], [2.5, 184.0], [2.6, 186.0], [2.7, 188.0], [2.8, 189.0], [2.9, 189.0], [3.0, 190.0], [3.1, 192.0], [3.2, 193.0], [3.3, 194.0], [3.4, 195.0], [3.5, 196.0], [3.6, 197.0], [3.7, 198.0], [3.8, 198.0], [3.9, 199.0], [4.0, 200.0], [4.1, 200.0], [4.2, 201.0], [4.3, 201.0], [4.4, 202.0], [4.5, 202.0], [4.6, 203.0], [4.7, 203.0], [4.8, 204.0], [4.9, 204.0], [5.0, 204.0], [5.1, 205.0], [5.2, 205.0], [5.3, 205.0], [5.4, 206.0], [5.5, 206.0], [5.6, 207.0], [5.7, 207.0], [5.8, 207.0], [5.9, 208.0], [6.0, 208.0], [6.1, 208.0], [6.2, 208.0], [6.3, 209.0], [6.4, 209.0], [6.5, 209.0], [6.6, 210.0], [6.7, 210.0], [6.8, 210.0], [6.9, 211.0], [7.0, 211.0], [7.1, 211.0], [7.2, 212.0], [7.3, 212.0], [7.4, 212.0], [7.5, 213.0], [7.6, 213.0], [7.7, 213.0], [7.8, 214.0], [7.9, 214.0], [8.0, 214.0], [8.1, 214.0], [8.2, 215.0], [8.3, 215.0], [8.4, 215.0], [8.5, 216.0], [8.6, 216.0], [8.7, 216.0], [8.8, 217.0], [8.9, 217.0], [9.0, 217.0], [9.1, 218.0], [9.2, 218.0], [9.3, 218.0], [9.4, 218.0], [9.5, 219.0], [9.6, 219.0], [9.7, 219.0], [9.8, 219.0], [9.9, 220.0], [10.0, 220.0], [10.1, 220.0], [10.2, 221.0], [10.3, 221.0], [10.4, 221.0], [10.5, 221.0], [10.6, 222.0], [10.7, 222.0], [10.8, 222.0], [10.9, 222.0], [11.0, 223.0], [11.1, 223.0], [11.2, 223.0], [11.3, 224.0], [11.4, 224.0], [11.5, 224.0], [11.6, 224.0], [11.7, 225.0], [11.8, 225.0], [11.9, 225.0], [12.0, 225.0], [12.1, 226.0], [12.2, 226.0], [12.3, 226.0], [12.4, 226.0], [12.5, 226.0], [12.6, 227.0], [12.7, 227.0], [12.8, 227.0], [12.9, 227.0], [13.0, 227.0], [13.1, 228.0], [13.2, 228.0], [13.3, 228.0], [13.4, 228.0], [13.5, 229.0], [13.6, 229.0], [13.7, 229.0], [13.8, 229.0], [13.9, 230.0], [14.0, 230.0], [14.1, 230.0], [14.2, 230.0], [14.3, 231.0], [14.4, 231.0], [14.5, 231.0], [14.6, 231.0], [14.7, 231.0], [14.8, 232.0], [14.9, 232.0], [15.0, 232.0], [15.1, 232.0], [15.2, 233.0], [15.3, 233.0], [15.4, 233.0], [15.5, 233.0], [15.6, 233.0], [15.7, 234.0], [15.8, 234.0], [15.9, 234.0], [16.0, 234.0], [16.1, 234.0], [16.2, 235.0], [16.3, 235.0], [16.4, 235.0], [16.5, 236.0], [16.6, 236.0], [16.7, 236.0], [16.8, 236.0], [16.9, 236.0], [17.0, 237.0], [17.1, 237.0], [17.2, 237.0], [17.3, 237.0], [17.4, 237.0], [17.5, 237.0], [17.6, 238.0], [17.7, 238.0], [17.8, 238.0], [17.9, 238.0], [18.0, 238.0], [18.1, 239.0], [18.2, 239.0], [18.3, 239.0], [18.4, 239.0], [18.5, 239.0], [18.6, 239.0], [18.7, 240.0], [18.8, 240.0], [18.9, 240.0], [19.0, 240.0], [19.1, 241.0], [19.2, 241.0], [19.3, 241.0], [19.4, 241.0], [19.5, 241.0], [19.6, 242.0], [19.7, 242.0], [19.8, 242.0], [19.9, 242.0], [20.0, 242.0], [20.1, 243.0], [20.2, 243.0], [20.3, 243.0], [20.4, 243.0], [20.5, 243.0], [20.6, 244.0], [20.7, 244.0], [20.8, 244.0], [20.9, 244.0], [21.0, 244.0], [21.1, 244.0], [21.2, 244.0], [21.3, 245.0], [21.4, 245.0], [21.5, 245.0], [21.6, 245.0], [21.7, 246.0], [21.8, 246.0], [21.9, 246.0], [22.0, 246.0], [22.1, 246.0], [22.2, 246.0], [22.3, 246.0], [22.4, 247.0], [22.5, 247.0], [22.6, 247.0], [22.7, 247.0], [22.8, 247.0], [22.9, 247.0], [23.0, 248.0], [23.1, 248.0], [23.2, 248.0], [23.3, 248.0], [23.4, 248.0], [23.5, 248.0], [23.6, 249.0], [23.7, 249.0], [23.8, 249.0], [23.9, 249.0], [24.0, 249.0], [24.1, 250.0], [24.2, 250.0], [24.3, 250.0], [24.4, 250.0], [24.5, 250.0], [24.6, 251.0], [24.7, 251.0], [24.8, 251.0], [24.9, 251.0], [25.0, 251.0], [25.1, 251.0], [25.2, 252.0], [25.3, 252.0], [25.4, 252.0], [25.5, 252.0], [25.6, 253.0], [25.7, 253.0], [25.8, 253.0], [25.9, 253.0], [26.0, 253.0], [26.1, 253.0], [26.2, 254.0], [26.3, 254.0], [26.4, 254.0], [26.5, 254.0], [26.6, 254.0], [26.7, 254.0], [26.8, 255.0], [26.9, 255.0], [27.0, 255.0], [27.1, 255.0], [27.2, 256.0], [27.3, 256.0], [27.4, 256.0], [27.5, 256.0], [27.6, 256.0], [27.7, 256.0], [27.8, 257.0], [27.9, 257.0], [28.0, 257.0], [28.1, 257.0], [28.2, 257.0], [28.3, 257.0], [28.4, 258.0], [28.5, 258.0], [28.6, 258.0], [28.7, 258.0], [28.8, 258.0], [28.9, 259.0], [29.0, 259.0], [29.1, 259.0], [29.2, 259.0], [29.3, 259.0], [29.4, 259.0], [29.5, 260.0], [29.6, 260.0], [29.7, 260.0], [29.8, 260.0], [29.9, 260.0], [30.0, 260.0], [30.1, 261.0], [30.2, 261.0], [30.3, 261.0], [30.4, 261.0], [30.5, 261.0], [30.6, 261.0], [30.7, 262.0], [30.8, 262.0], [30.9, 262.0], [31.0, 262.0], [31.1, 262.0], [31.2, 262.0], [31.3, 263.0], [31.4, 263.0], [31.5, 263.0], [31.6, 263.0], [31.7, 263.0], [31.8, 263.0], [31.9, 264.0], [32.0, 264.0], [32.1, 264.0], [32.2, 264.0], [32.3, 264.0], [32.4, 265.0], [32.5, 265.0], [32.6, 265.0], [32.7, 265.0], [32.8, 266.0], [32.9, 266.0], [33.0, 266.0], [33.1, 266.0], [33.2, 266.0], [33.3, 266.0], [33.4, 267.0], [33.5, 267.0], [33.6, 267.0], [33.7, 267.0], [33.8, 267.0], [33.9, 267.0], [34.0, 268.0], [34.1, 268.0], [34.2, 268.0], [34.3, 268.0], [34.4, 268.0], [34.5, 269.0], [34.6, 269.0], [34.7, 269.0], [34.8, 269.0], [34.9, 269.0], [35.0, 269.0], [35.1, 270.0], [35.2, 270.0], [35.3, 270.0], [35.4, 270.0], [35.5, 270.0], [35.6, 271.0], [35.7, 271.0], [35.8, 271.0], [35.9, 271.0], [36.0, 271.0], [36.1, 271.0], [36.2, 272.0], [36.3, 272.0], [36.4, 272.0], [36.5, 272.0], [36.6, 272.0], [36.7, 273.0], [36.8, 273.0], [36.9, 273.0], [37.0, 273.0], [37.1, 273.0], [37.2, 273.0], [37.3, 274.0], [37.4, 274.0], [37.5, 274.0], [37.6, 274.0], [37.7, 275.0], [37.8, 275.0], [37.9, 275.0], [38.0, 275.0], [38.1, 275.0], [38.2, 275.0], [38.3, 276.0], [38.4, 276.0], [38.5, 276.0], [38.6, 276.0], [38.7, 276.0], [38.8, 276.0], [38.9, 277.0], [39.0, 277.0], [39.1, 277.0], [39.2, 277.0], [39.3, 277.0], [39.4, 277.0], [39.5, 278.0], [39.6, 278.0], [39.7, 278.0], [39.8, 278.0], [39.9, 278.0], [40.0, 279.0], [40.1, 279.0], [40.2, 279.0], [40.3, 279.0], [40.4, 279.0], [40.5, 279.0], [40.6, 280.0], [40.7, 280.0], [40.8, 280.0], [40.9, 280.0], [41.0, 280.0], [41.1, 281.0], [41.2, 281.0], [41.3, 281.0], [41.4, 281.0], [41.5, 281.0], [41.6, 282.0], [41.7, 282.0], [41.8, 282.0], [41.9, 282.0], [42.0, 283.0], [42.1, 283.0], [42.2, 283.0], [42.3, 283.0], [42.4, 283.0], [42.5, 284.0], [42.6, 284.0], [42.7, 284.0], [42.8, 284.0], [42.9, 284.0], [43.0, 285.0], [43.1, 285.0], [43.2, 285.0], [43.3, 285.0], [43.4, 285.0], [43.5, 286.0], [43.6, 286.0], [43.7, 286.0], [43.8, 286.0], [43.9, 286.0], [44.0, 287.0], [44.1, 287.0], [44.2, 287.0], [44.3, 287.0], [44.4, 288.0], [44.5, 288.0], [44.6, 288.0], [44.7, 289.0], [44.8, 289.0], [44.9, 289.0], [45.0, 289.0], [45.1, 289.0], [45.2, 290.0], [45.3, 290.0], [45.4, 290.0], [45.5, 290.0], [45.6, 291.0], [45.7, 291.0], [45.8, 291.0], [45.9, 291.0], [46.0, 292.0], [46.1, 292.0], [46.2, 292.0], [46.3, 292.0], [46.4, 293.0], [46.5, 293.0], [46.6, 293.0], [46.7, 293.0], [46.8, 294.0], [46.9, 294.0], [47.0, 294.0], [47.1, 295.0], [47.2, 295.0], [47.3, 295.0], [47.4, 295.0], [47.5, 296.0], [47.6, 296.0], [47.7, 296.0], [47.8, 297.0], [47.9, 297.0], [48.0, 297.0], [48.1, 297.0], [48.2, 298.0], [48.3, 298.0], [48.4, 298.0], [48.5, 298.0], [48.6, 299.0], [48.7, 299.0], [48.8, 299.0], [48.9, 299.0], [49.0, 299.0], [49.1, 300.0], [49.2, 300.0], [49.3, 300.0], [49.4, 300.0], [49.5, 301.0], [49.6, 301.0], [49.7, 301.0], [49.8, 301.0], [49.9, 302.0], [50.0, 302.0], [50.1, 302.0], [50.2, 302.0], [50.3, 303.0], [50.4, 303.0], [50.5, 303.0], [50.6, 304.0], [50.7, 304.0], [50.8, 304.0], [50.9, 304.0], [51.0, 305.0], [51.1, 305.0], [51.2, 305.0], [51.3, 305.0], [51.4, 306.0], [51.5, 306.0], [51.6, 306.0], [51.7, 307.0], [51.8, 307.0], [51.9, 307.0], [52.0, 308.0], [52.1, 308.0], [52.2, 308.0], [52.3, 308.0], [52.4, 309.0], [52.5, 309.0], [52.6, 309.0], [52.7, 309.0], [52.8, 310.0], [52.9, 310.0], [53.0, 310.0], [53.1, 311.0], [53.2, 311.0], [53.3, 311.0], [53.4, 311.0], [53.5, 312.0], [53.6, 312.0], [53.7, 312.0], [53.8, 313.0], [53.9, 313.0], [54.0, 313.0], [54.1, 313.0], [54.2, 314.0], [54.3, 314.0], [54.4, 314.0], [54.5, 315.0], [54.6, 315.0], [54.7, 315.0], [54.8, 316.0], [54.9, 316.0], [55.0, 316.0], [55.1, 316.0], [55.2, 317.0], [55.3, 317.0], [55.4, 318.0], [55.5, 318.0], [55.6, 318.0], [55.7, 319.0], [55.8, 319.0], [55.9, 319.0], [56.0, 320.0], [56.1, 320.0], [56.2, 321.0], [56.3, 321.0], [56.4, 322.0], [56.5, 322.0], [56.6, 322.0], [56.7, 323.0], [56.8, 323.0], [56.9, 324.0], [57.0, 324.0], [57.1, 324.0], [57.2, 325.0], [57.3, 326.0], [57.4, 326.0], [57.5, 326.0], [57.6, 327.0], [57.7, 327.0], [57.8, 328.0], [57.9, 328.0], [58.0, 329.0], [58.1, 329.0], [58.2, 330.0], [58.3, 330.0], [58.4, 331.0], [58.5, 331.0], [58.6, 332.0], [58.7, 333.0], [58.8, 333.0], [58.9, 334.0], [59.0, 334.0], [59.1, 334.0], [59.2, 335.0], [59.3, 336.0], [59.4, 336.0], [59.5, 337.0], [59.6, 338.0], [59.7, 339.0], [59.8, 339.0], [59.9, 340.0], [60.0, 341.0], [60.1, 341.0], [60.2, 341.0], [60.3, 342.0], [60.4, 342.0], [60.5, 343.0], [60.6, 343.0], [60.7, 344.0], [60.8, 344.0], [60.9, 344.0], [61.0, 345.0], [61.1, 346.0], [61.2, 346.0], [61.3, 347.0], [61.4, 348.0], [61.5, 348.0], [61.6, 349.0], [61.7, 350.0], [61.8, 350.0], [61.9, 350.0], [62.0, 351.0], [62.1, 351.0], [62.2, 352.0], [62.3, 353.0], [62.4, 353.0], [62.5, 354.0], [62.6, 354.0], [62.7, 355.0], [62.8, 356.0], [62.9, 356.0], [63.0, 357.0], [63.1, 357.0], [63.2, 358.0], [63.3, 358.0], [63.4, 359.0], [63.5, 359.0], [63.6, 360.0], [63.7, 360.0], [63.8, 361.0], [63.9, 361.0], [64.0, 362.0], [64.1, 362.0], [64.2, 363.0], [64.3, 363.0], [64.4, 364.0], [64.5, 365.0], [64.6, 365.0], [64.7, 366.0], [64.8, 367.0], [64.9, 367.0], [65.0, 368.0], [65.1, 369.0], [65.2, 369.0], [65.3, 370.0], [65.4, 371.0], [65.5, 371.0], [65.6, 372.0], [65.7, 373.0], [65.8, 373.0], [65.9, 374.0], [66.0, 374.0], [66.1, 375.0], [66.2, 376.0], [66.3, 377.0], [66.4, 377.0], [66.5, 378.0], [66.6, 378.0], [66.7, 379.0], [66.8, 380.0], [66.9, 380.0], [67.0, 381.0], [67.1, 381.0], [67.2, 382.0], [67.3, 383.0], [67.4, 383.0], [67.5, 384.0], [67.6, 384.0], [67.7, 385.0], [67.8, 385.0], [67.9, 386.0], [68.0, 387.0], [68.1, 387.0], [68.2, 388.0], [68.3, 389.0], [68.4, 389.0], [68.5, 390.0], [68.6, 390.0], [68.7, 391.0], [68.8, 392.0], [68.9, 393.0], [69.0, 394.0], [69.1, 394.0], [69.2, 395.0], [69.3, 395.0], [69.4, 396.0], [69.5, 396.0], [69.6, 397.0], [69.7, 398.0], [69.8, 398.0], [69.9, 399.0], [70.0, 400.0], [70.1, 400.0], [70.2, 401.0], [70.3, 402.0], [70.4, 402.0], [70.5, 403.0], [70.6, 404.0], [70.7, 405.0], [70.8, 405.0], [70.9, 406.0], [71.0, 407.0], [71.1, 407.0], [71.2, 408.0], [71.3, 409.0], [71.4, 410.0], [71.5, 411.0], [71.6, 412.0], [71.7, 413.0], [71.8, 414.0], [71.9, 414.0], [72.0, 415.0], [72.1, 416.0], [72.2, 417.0], [72.3, 418.0], [72.4, 419.0], [72.5, 421.0], [72.6, 421.0], [72.7, 422.0], [72.8, 423.0], [72.9, 424.0], [73.0, 425.0], [73.1, 426.0], [73.2, 427.0], [73.3, 428.0], [73.4, 429.0], [73.5, 430.0], [73.6, 431.0], [73.7, 432.0], [73.8, 433.0], [73.9, 435.0], [74.0, 435.0], [74.1, 436.0], [74.2, 437.0], [74.3, 437.0], [74.4, 438.0], [74.5, 439.0], [74.6, 440.0], [74.7, 441.0], [74.8, 442.0], [74.9, 442.0], [75.0, 443.0], [75.1, 444.0], [75.2, 444.0], [75.3, 445.0], [75.4, 446.0], [75.5, 447.0], [75.6, 447.0], [75.7, 448.0], [75.8, 449.0], [75.9, 450.0], [76.0, 451.0], [76.1, 452.0], [76.2, 453.0], [76.3, 454.0], [76.4, 455.0], [76.5, 456.0], [76.6, 457.0], [76.7, 458.0], [76.8, 460.0], [76.9, 461.0], [77.0, 461.0], [77.1, 462.0], [77.2, 463.0], [77.3, 464.0], [77.4, 465.0], [77.5, 466.0], [77.6, 467.0], [77.7, 468.0], [77.8, 469.0], [77.9, 470.0], [78.0, 470.0], [78.1, 471.0], [78.2, 472.0], [78.3, 473.0], [78.4, 474.0], [78.5, 474.0], [78.6, 475.0], [78.7, 476.0], [78.8, 477.0], [78.9, 478.0], [79.0, 479.0], [79.1, 480.0], [79.2, 481.0], [79.3, 482.0], [79.4, 483.0], [79.5, 483.0], [79.6, 484.0], [79.7, 485.0], [79.8, 485.0], [79.9, 486.0], [80.0, 487.0], [80.1, 488.0], [80.2, 489.0], [80.3, 489.0], [80.4, 490.0], [80.5, 491.0], [80.6, 492.0], [80.7, 493.0], [80.8, 493.0], [80.9, 494.0], [81.0, 495.0], [81.1, 497.0], [81.2, 498.0], [81.3, 498.0], [81.4, 500.0], [81.5, 500.0], [81.6, 501.0], [81.7, 502.0], [81.8, 503.0], [81.9, 504.0], [82.0, 505.0], [82.1, 506.0], [82.2, 507.0], [82.3, 508.0], [82.4, 508.0], [82.5, 509.0], [82.6, 511.0], [82.7, 512.0], [82.8, 512.0], [82.9, 513.0], [83.0, 514.0], [83.1, 515.0], [83.2, 516.0], [83.3, 517.0], [83.4, 518.0], [83.5, 520.0], [83.6, 520.0], [83.7, 521.0], [83.8, 522.0], [83.9, 523.0], [84.0, 524.0], [84.1, 525.0], [84.2, 526.0], [84.3, 527.0], [84.4, 528.0], [84.5, 528.0], [84.6, 529.0], [84.7, 530.0], [84.8, 530.0], [84.9, 531.0], [85.0, 531.0], [85.1, 532.0], [85.2, 534.0], [85.3, 534.0], [85.4, 536.0], [85.5, 537.0], [85.6, 538.0], [85.7, 538.0], [85.8, 539.0], [85.9, 540.0], [86.0, 541.0], [86.1, 542.0], [86.2, 543.0], [86.3, 544.0], [86.4, 545.0], [86.5, 546.0], [86.6, 546.0], [86.7, 547.0], [86.8, 548.0], [86.9, 549.0], [87.0, 550.0], [87.1, 550.0], [87.2, 551.0], [87.3, 552.0], [87.4, 552.0], [87.5, 553.0], [87.6, 554.0], [87.7, 555.0], [87.8, 555.0], [87.9, 556.0], [88.0, 557.0], [88.1, 558.0], [88.2, 558.0], [88.3, 559.0], [88.4, 560.0], [88.5, 561.0], [88.6, 562.0], [88.7, 563.0], [88.8, 563.0], [88.9, 564.0], [89.0, 565.0], [89.1, 565.0], [89.2, 566.0], [89.3, 567.0], [89.4, 568.0], [89.5, 569.0], [89.6, 569.0], [89.7, 570.0], [89.8, 571.0], [89.9, 571.0], [90.0, 572.0], [90.1, 572.0], [90.2, 573.0], [90.3, 574.0], [90.4, 575.0], [90.5, 575.0], [90.6, 576.0], [90.7, 577.0], [90.8, 578.0], [90.9, 579.0], [91.0, 579.0], [91.1, 580.0], [91.2, 581.0], [91.3, 582.0], [91.4, 582.0], [91.5, 583.0], [91.6, 585.0], [91.7, 586.0], [91.8, 587.0], [91.9, 588.0], [92.0, 589.0], [92.1, 589.0], [92.2, 590.0], [92.3, 591.0], [92.4, 592.0], [92.5, 593.0], [92.6, 594.0], [92.7, 595.0], [92.8, 596.0], [92.9, 597.0], [93.0, 597.0], [93.1, 599.0], [93.2, 599.0], [93.3, 600.0], [93.4, 601.0], [93.5, 602.0], [93.6, 604.0], [93.7, 605.0], [93.8, 606.0], [93.9, 607.0], [94.0, 608.0], [94.1, 608.0], [94.2, 609.0], [94.3, 610.0], [94.4, 611.0], [94.5, 611.0], [94.6, 612.0], [94.7, 614.0], [94.8, 615.0], [94.9, 616.0], [95.0, 617.0], [95.1, 618.0], [95.2, 620.0], [95.3, 621.0], [95.4, 622.0], [95.5, 623.0], [95.6, 624.0], [95.7, 625.0], [95.8, 626.0], [95.9, 627.0], [96.0, 629.0], [96.1, 630.0], [96.2, 632.0], [96.3, 633.0], [96.4, 635.0], [96.5, 636.0], [96.6, 639.0], [96.7, 640.0], [96.8, 642.0], [96.9, 644.0], [97.0, 645.0], [97.1, 646.0], [97.2, 648.0], [97.3, 650.0], [97.4, 651.0], [97.5, 653.0], [97.6, 655.0], [97.7, 657.0], [97.8, 659.0], [97.9, 661.0], [98.0, 662.0], [98.1, 663.0], [98.2, 666.0], [98.3, 669.0], [98.4, 671.0], [98.5, 673.0], [98.6, 674.0], [98.7, 676.0], [98.8, 681.0], [98.9, 685.0], [99.0, 689.0], [99.1, 694.0], [99.2, 700.0], [99.3, 706.0], [99.4, 722.0], [99.5, 740.0], [99.6, 753.0], [99.7, 777.0], [99.8, 785.0], [99.9, 798.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 7358.0, "series": [{"data": [[0.0, 93.0], [1100.0, 1.0], [600.0, 968.0], [300.0, 3419.0], [700.0, 120.0], [100.0, 555.0], [200.0, 7358.0], [400.0, 1864.0], [800.0, 10.0], [900.0, 3.0], [500.0, 1938.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 3018.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 13311.0, "series": [{"data": [[0.0, 13311.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 3018.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 35.63622409823491, "minX": 1.7968533E12, "maxY": 50.0, "series": [{"data": [[1.7968533E12, 35.63622409823491], [1.79685342E12, 49.84947433518864], [1.79685336E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685342E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 69.875, "minX": 1.0, "maxY": 517.2499999999999, "series": [{"data": [[2.0, 426.0], [4.0, 436.0], [5.0, 405.0], [6.0, 411.0], [7.0, 415.0], [8.0, 502.3333333333333], [9.0, 69.875], [10.0, 103.85714285714286], [11.0, 218.88888888888889], [12.0, 178.86666666666667], [13.0, 134.19354838709677], [14.0, 108.09677419354838], [15.0, 108.00000000000001], [16.0, 143.0], [17.0, 157.41666666666666], [18.0, 318.3333333333333], [19.0, 351.80000000000007], [20.0, 156.90322580645164], [21.0, 129.17857142857144], [22.0, 145.97058823529412], [23.0, 191.50000000000003], [24.0, 250.55555555555554], [25.0, 356.24999999999994], [26.0, 177.51612903225802], [27.0, 189.29629629629628], [28.0, 192.88235294117646], [29.0, 178.28124999999997], [30.0, 230.55555555555551], [31.0, 361.4545454545455], [32.0, 457.6], [33.0, 275.4374999999999], [34.0, 265.67999999999995], [35.0, 244.40540540540545], [36.0, 210.3548387096774], [37.0, 365.375], [38.0, 498.0769230769231], [39.0, 517.2499999999999], [40.0, 334.2068965517242], [41.0, 289.03333333333336], [42.0, 288.51724137931035], [43.0, 322.63157894736844], [44.0, 453.0], [45.0, 513.4347826086956], [46.0, 415.10714285714283], [47.0, 334.14705882352945], [48.0, 306.74193548387103], [49.0, 319.56666666666666], [50.0, 358.10922124470494], [1.0, 419.0]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.77928838263199, 352.13564823320166]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 3865.5666666666666, "minX": 1.7968533E12, "maxY": 37297.38333333333, "series": [{"data": [[1.7968533E12, 6011.066666666667], [1.79685342E12, 37297.38333333333], [1.79685336E12, 32017.666666666668]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968533E12, 3865.5666666666666], [1.79685342E12, 23985.5], [1.79685336E12, 20591.633333333335]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685342E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 284.4681504221031, "minX": 1.7968533E12, "maxY": 431.8170292465054, "series": [{"data": [[1.7968533E12, 284.4681504221031], [1.79685342E12, 294.63438466295696], [1.79685336E12, 431.8170292465054]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685342E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 284.4128933231009, "minX": 1.7968533E12, "maxY": 431.80435095807513, "series": [{"data": [[1.7968533E12, 284.4128933231009], [1.79685342E12, 294.6256029684604], [1.79685336E12, 431.80435095807513]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685342E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968533E12, "maxY": 8.769762087490404, "series": [{"data": [[1.7968533E12, 8.769762087490404], [1.79685342E12, 0.0], [1.79685336E12, 1.8622676847716448]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685342E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 29.0, "minX": 1.7968533E12, "maxY": 1141.0, "series": [{"data": [[1.7968533E12, 1141.0], [1.79685342E12, 617.0], [1.79685336E12, 964.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968533E12, 488.60000000000014], [1.79685342E12, 444.0], [1.79685336E12, 625.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968533E12, 616.8800000000001], [1.79685342E12, 573.0], [1.79685336E12, 749.5799999999999]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968533E12, 527.0], [1.79685342E12, 501.0], [1.79685336E12, 660.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968533E12, 29.0], [1.79685342E12, 169.0], [1.79685336E12, 201.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968533E12, 286.0], [1.79685342E12, 264.0], [1.79685336E12, 404.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685342E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 129.0, "minX": 9.0, "maxY": 655.5, "series": [{"data": [[9.0, 603.0], [73.0, 644.0], [76.0, 655.5], [81.0, 580.0], [82.0, 596.0], [83.0, 626.0], [86.0, 578.5], [85.0, 582.0], [87.0, 586.5], [91.0, 387.5], [88.0, 595.5], [90.0, 568.0], [92.0, 383.0], [96.0, 468.0], [97.0, 549.5], [99.0, 525.0], [102.0, 286.5], [100.0, 519.0], [105.0, 225.0], [106.0, 351.5], [104.0, 477.0], [108.0, 465.0], [111.0, 486.5], [110.0, 501.0], [113.0, 421.0], [112.0, 550.5], [115.0, 491.0], [118.0, 419.5], [120.0, 335.0], [122.0, 391.5], [121.0, 397.0], [126.0, 355.0], [125.0, 291.0], [132.0, 129.0], [131.0, 179.0], [134.0, 320.5], [135.0, 391.0], [133.0, 364.0], [129.0, 344.0], [140.0, 343.0], [142.0, 330.5], [143.0, 282.0], [138.0, 304.5], [141.0, 350.0], [139.0, 323.0], [144.0, 303.0], [150.0, 273.5], [147.0, 381.0], [151.0, 330.0], [148.0, 319.5], [157.0, 271.0], [158.0, 326.0], [153.0, 281.0], [164.0, 286.0], [167.0, 273.0], [166.0, 302.5], [161.0, 281.0], [163.0, 333.0], [162.0, 233.0], [168.0, 288.0], [178.0, 260.5], [183.0, 272.0], [182.0, 281.0], [177.0, 224.0], [184.0, 273.5], [186.0, 261.5], [185.0, 256.0], [189.0, 238.0], [191.0, 226.0], [193.0, 260.0], [196.0, 251.0], [192.0, 249.0], [194.0, 258.0], [197.0, 224.0], [203.0, 268.0], [206.0, 249.0], [204.0, 250.0], [201.0, 236.0], [207.0, 244.0], [208.0, 242.0], [214.0, 237.0], [227.0, 213.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 227.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 129.0, "minX": 9.0, "maxY": 655.5, "series": [{"data": [[9.0, 592.0], [73.0, 644.0], [76.0, 655.5], [81.0, 580.0], [82.0, 596.0], [83.0, 626.0], [86.0, 578.5], [85.0, 582.0], [87.0, 586.5], [91.0, 387.5], [88.0, 595.0], [90.0, 568.0], [92.0, 383.0], [96.0, 468.0], [97.0, 549.5], [99.0, 525.0], [102.0, 286.5], [100.0, 519.0], [105.0, 225.0], [106.0, 351.5], [104.0, 476.5], [108.0, 465.0], [111.0, 486.5], [110.0, 501.0], [113.0, 421.0], [112.0, 550.5], [115.0, 491.0], [118.0, 419.5], [120.0, 335.0], [122.0, 391.5], [121.0, 397.0], [126.0, 355.0], [125.0, 291.0], [132.0, 129.0], [131.0, 179.0], [134.0, 320.5], [135.0, 391.0], [133.0, 364.0], [129.0, 344.0], [140.0, 343.0], [142.0, 330.5], [143.0, 282.0], [138.0, 304.5], [141.0, 350.0], [139.0, 323.0], [144.0, 303.0], [150.0, 273.5], [147.0, 381.0], [151.0, 330.0], [148.0, 319.5], [157.0, 271.0], [158.0, 326.0], [153.0, 281.0], [164.0, 286.0], [167.0, 273.0], [166.0, 302.5], [161.0, 281.0], [163.0, 333.0], [162.0, 233.0], [168.0, 288.0], [178.0, 260.5], [183.0, 272.0], [182.0, 281.0], [177.0, 224.0], [184.0, 273.5], [186.0, 261.5], [185.0, 256.0], [189.0, 238.0], [191.0, 226.0], [193.0, 260.0], [196.0, 250.5], [192.0, 249.0], [194.0, 258.0], [197.0, 224.0], [203.0, 268.0], [206.0, 249.0], [204.0, 250.0], [201.0, 236.0], [207.0, 244.0], [208.0, 242.0], [214.0, 237.0], [227.0, 213.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 227.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 22.55, "minX": 1.7968533E12, "maxY": 133.91666666666666, "series": [{"data": [[1.7968533E12, 22.55], [1.79685342E12, 133.91666666666666], [1.79685336E12, 115.68333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685342E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 21.716666666666665, "minX": 1.7968533E12, "maxY": 134.75, "series": [{"data": [[1.7968533E12, 21.716666666666665], [1.79685342E12, 134.75], [1.79685336E12, 115.68333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685342E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 21.716666666666665, "minX": 1.7968533E12, "maxY": 134.75, "series": [{"data": [[1.7968533E12, 21.716666666666665], [1.79685342E12, 134.75], [1.79685336E12, 115.68333333333334]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685342E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 21.716666666666665, "minX": 1.7968533E12, "maxY": 134.75, "series": [{"data": [[1.7968533E12, 21.716666666666665], [1.79685342E12, 134.75], [1.79685336E12, 115.68333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685342E12, "title": "Total Transactions Per Second"}},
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

